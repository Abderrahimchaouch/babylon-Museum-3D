import { Objects } from './objects.js';

function Furniture(canvas, scene, engine) {
    this.canvas = canvas;
    this.scene = scene;
    this.engine = engine;
}

Furniture.prototype.create = function () {
    // var canvas = document.getElementById("renderCanvas");
    var canvas = this.canvas;

    var startRenderLoop = function (engine, canvas) {
        engine.runRenderLoop(function () {
            if (sceneToRender && sceneToRender.activeCamera) {
                sceneToRender.render();
            }
        });
    }

    var engine = this.engine;
    var scene = this.scene;
    var sceneToRender = this.scene;

    var createDefaultEngine = function () { return new BABYLON.Engine(canvas, true, { preserveDrawingBuffer: true, stencil: true, disableWebGL2Support: false }); };
    const BASEBOARD_HEIGHT = 0.15;
    const KEYBOARD_MOVE_INCREMENT = 0.1;
    const KEYBOARD_ROTATE_INCREMENT = Math.PI / 8;
    const ON_MOUSE_DOWN = 'onMouseDown';
    const ON_MOUSE_UP = 'onMouseUp';
    const ON_MOUSE_MOVE = 'onMouseMove';
    const ON_CLICK = 'onClick';
    const MESH_OUTLINE_COLOR = "#FFFFFF";
    const MESH_OVERLAY_COLOR = "#FFFFFF";

    // Babylon units roughly translate to meters, so to go between the two
    // we use this helper function
    const convertFeetToBabylonUnits = feetDimension => feetDimension * 0.3048;

    // Try changing these to see how the room shape changes!
    const DEFAULT_ROOM_DIMENSIONS = {
        width: convertFeetToBabylonUnits(14), // The length of the floor along the x axis
        depth: convertFeetToBabylonUnits(10), // Thelength of the floor along the z axis
        height: convertFeetToBabylonUnits(8.5) // The height of the walls
    };

    const BROWSER_SCENE_ACTION_MAP = {
        // there is no browser equivalent for this one
        OnEveryFrameTrigger: 'OnEveryFrameTrigger',
        OnKeyDown: 'OnKeyDownTrigger',
        OnKeyUp: 'OnKeyUpTrigger'
    };

    // There are tons more. See https://doc.babylonjs.com/api/classes/babylon.scene
    const BROWSER_SCENE_EVENT_MAP = {
        [ON_MOUSE_DOWN]: 'onPointerDown',
        [ON_MOUSE_UP]: 'onPointerUp',
        [ON_MOUSE_MOVE]: 'onPointerMove',
        [ON_CLICK]: 'onPointerPick'
    };

    // There are more. See https://doc.babylonjs.com/how_to/how_to_use_actions#triggers
    const BROWSER_MESH_ACTION_MAP = {
        onMouseEnter: 'OnPointerOverTrigger',
        onMouseLeave: 'OnPointerOutTrigger',
        onMouseDown: 'OnPickDownTrigger',
        onMouseUp: 'OnPickUpTrigger',
        onClick: 'OnPickTrigger',
        onDoubleClick: 'OnDoublePickTrigger'
    };

    // There are tons more. See https://doc.babylonjs.com/api/classes/babylon.mesh
    const BROWSER_MESH_EVENT_MAP = {
        onLoad: 'onReady'
    };
    // Method used to create floor from room dimensions
    const createFloor = ({
        scene,
        floorMaterial = null,
        origin = { x: 0, y: 0, z: 0 },
        dimensions = DEFAULT_ROOM_DIMENSIONS
    }) => {
        // In this case the 'height' of the ground is actually the depth of the room
        // because the ground is a 2 dimensional object
        // Check out https://doc.babylonjs.com/how_to/set_shapes and 
        // https://doc.babylonjs.com/api/classes/babylon.groundmesh for more info
        const floor = BABYLON.MeshBuilder.CreateGround(
            "floor",
            {
                width: dimensions.width,
                height: dimensions.depth
            },
            scene
        );

        // Due to a phenomenon called 'z-fighting', we want the floor to be a smidge lower than all the
        // meshes we load into the scene
        floor.position = new BABYLON.Vector3(origin.x, origin.y - 0.01, origin.z);
        if (floorMaterial) {
            floor.material = floorMaterial;
        }
        // This means we don't want the user to be able to select the floor
        floor.isPickable = false;
    }

    // Minor helper functions
    // Used to filter out mesh shadows
    const isNotShadow = m => !m.name.includes('shadow');

    const getRootUrl = gltfUrl => {
        const rootUrl = gltfUrl.substring(0, gltfUrl.lastIndexOf('/') + 1);
        if (!rootUrl.includes('https')) {
            return '';
        }
        return rootUrl;
    };

    const getModelFileName = gltfUrl => {
        const modelFile = gltfUrl.substring(gltfUrl.lastIndexOf('/') + 1);
        if (!modelFile.includes('.glb') && !modelFile.includes('.gltf')) {
            return '';
        }
        return modelFile;
    };

    const getGLTFParts = gltfUrl => {
        const rootUrl = getRootUrl(gltfUrl);
        const model = getModelFileName(gltfUrl);
        return { rootUrl, model };
    };

    // Function to add external meshes to the room
    // https://doc.babylonjs.com/api/classes/babylon.mesh
    // https://doc.babylonjs.com/how_to/how_to_use_assetsmanager
    const addItem = ({
        assetsManager,
        gltfUrl,
        id,
        onSuccess,
        onError
    }) => {
        // If there's no gltfUrl, return early
        if (!gltfUrl) {
            return false;
        }

        const { rootUrl, model } = getGLTFParts(gltfUrl);

        if (!rootUrl || !model) {
            return false;
        }

        const meshTask = assetsManager.addMeshTask(id, '', rootUrl, model);
        // Pass in custom function to call after glb loads
        meshTask.onSuccess = onSuccess;
        // On error, just get rid of any problematic meshes
        meshTask.onError = task => {
            if (task.loadedMeshes && task.loadedMeshes.length > 0) {
                task.loadedMeshes.forEach(mesh => {
                    mesh.dispose();
                });
            }
        };
        return meshTask;
    };

    // Function to add events to each mesh loaded in one 'item'
    // Instead of calling document.element.onclick = function (e) {...},
    // we have to use babylon's custom event system
    const attachItemEventHandlers = (mesh, events) => {
        mesh.overlayColor = new BABYLON.Color3.FromHexString(MESH_OVERLAY_COLOR);
        mesh.outlineColor = new BABYLON.Color3.FromHexString(MESH_OUTLINE_COLOR);
        mesh.overlayAlpha = 0.35;

        mesh.actionManager = new BABYLON.ActionManager(scene);
        events.forEach(({ name, handler }) => {
            const eventName = BROWSER_MESH_ACTION_MAP[name] || BROWSER_MESH_EVENT_MAP[name];
            const action = new BABYLON.ExecuteCodeAction(
                BABYLON.ActionManager[eventName],
                handler
            );
            mesh.actionManager.registerAction(action);
        });
    }


    // This is the main function used in the playground -- it must be a var 
    // for re-rendering the scene on 'Run' to work
    var createScene = function (scene) {
        // const scene = new BABYLON.Scene(engine);
        scene.metadata = {};
        // Try changing this to see different backgrounds!
        scene.clearColor = new BABYLON.Color3.FromHexString('#c1e2e8');

        // Set default camera 
        // See https://doc.babylonjs.com/babylon101/cameras for more camera types
        const alphaRotation = -Math.PI / 3;
        const betaRotation = Math.PI / 3;
        const cameraRadius = 8;
        const arcRotateCamera = new BABYLON.ArcRotateCamera(
            'arcRotateCamera',
            alphaRotation,
            betaRotation,
            cameraRadius,
            BABYLON.Vector3(0, 0, 0),
            scene
        );
        arcRotateCamera.attachControl(canvas, true);

        // Set default lights 
        // We input a name, direction of light, and the scene
        // See https://doc.babylonjs.com/babylon101/lights for more light types
        const hemisphericLightIntensity = .75;
        const hemisphericLight = new BABYLON.HemisphericLight('light1', new BABYLON.Vector3(0, 1, 0), scene);
        hemisphericLight.intensity = hemisphericLightIntensity;

        const directionalLight1 = new BABYLON.DirectionalLight('light2', new BABYLON.Vector3(0.5, -1, 0.5), scene);
        directionalLight1.intensity = 1.75;

        const directionalLight2 = new BABYLON.DirectionalLight('light3', new BABYLON.Vector3(-0.5, -1, -0.5), scene);
        directionalLight2.intensity = 1.75;

        // Each mesh can be assigned a material -- try setting floorMaterial = null to see 
        // what happens to the floor without a material!
        // For more information on materials, see https://doc.babylonjs.com/babylon101/materials
        // and https://doc.babylonjs.com/api/classes/babylon.pbrmaterial for PBR materials specifically
        const floorMaterial = new BABYLON.PBRMaterial('wood', scene);
        // Here we are telling the PBR material to use an image as the basis for its generated texture
        floorMaterial.albedoTexture = new BABYLON.Texture('textures/wood.jpg', scene);
        // The metallic property determines how much light is reflected
        // The higher the number the "brighter" it is, but also the shinier
        floorMaterial.metallic = 1;
        // This is where we set how many times the image is repeated -- try changing the numbers to see
        // what happens
        floorMaterial.albedoTexture.uScale = 2;
        floorMaterial.albedoTexture.vScale = 2;

        var floor = createFloor({
            scene,
            floorMaterial
        });

        const wallMaterial = new BABYLON.PBRMaterial('wall', scene);
        wallMaterial.albedoColor = new BABYLON.Color3.FromHexString('#e2d7c2');
        wallMaterial.metallic = 1;

        const wallData = [
            {
                rotation: new BABYLON.Vector3(0, -Math.PI / 2, 0),
                material: wallMaterial
            },
            {
                rotation: new BABYLON.Vector3(0, Math.PI, 0),
                material: wallMaterial
            },
            {
                rotation: new BABYLON.Vector3(0, 0, 0),
                material: wallMaterial
            },
            {
                rotation: new BABYLON.Vector3(0, Math.PI / 2, 0),
                material: wallMaterial
            }
        ];

        // createWalls({wallData, scene});

        var assetsManager = new BABYLON.AssetsManager(scene);
        assetsManager.onProgress = function (remainingCount, totalCount, lastFinishedTask) {
            // engine.loadingUIText = 'We are loading the scene. ' + remainingCount + ' out of ' + totalCount + ' items still need to be loaded.';
        };

        // FURNITURES
        const objects = new Objects(scene, assetsManager);

        // scene, assetsManager = objects.createWallPrint({ x: 8.5, y: 30, z: 29 }, { x: 0, y: 88, z: 0 });
        // scene, assetsManager = objects.createRug({ x: 7, y: 0, z: 27.2 }, { x: 0, y: Math.PI / 2 + 88, z: 0 });
        // scene, assetsManager = objects.createCoffeTable({ x: 8, y: 0, z: 26.8 }, { x: 0, y: 88, z: 0 });
        scene, assetsManager = objects.createCouch({ x: 15, y: 0, z: 1 }, { x: 0, y: Math.PI, z: 0 });
        // scene, assetsManager = objects.createCouch({ x: 27, y: 5, z: 1 }, { x: 0, y: Math.PI, z: 0 });
        // scene, assetsManager = objects.createCouch({ x: 3, y: 5, z: 1 }, { x: 0, y: Math.PI, z: 0 });
        scene, assetsManager = objects.createPlant({ x: 19, y: 5, z: 10 }, { x: 0, y: 88, z: 0 });
        scene, assetsManager = objects.createPlant({ x: 11, y: 5, z: 10 }, { x: 0, y: 88, z: 0 });
        scene, assetsManager = objects.createPlant({ x: 19, y: 0, z: 15.75 }, { x: 0, y: 88, z: 0 });
        scene, assetsManager = objects.createPlant({ x: 11, y: 0, z: 15.75 }, { x: 0, y: 88, z: 0 });
        scene, assetsManager = objects.createBench({ x: 15, y: 5.4, z: 14 }, { x: 0, y: 88, z: 0 });

        // scene, assetsManager = objects.createBench({ x: 8, y: 5.4, z: 10.5 }, { x: 0, y: -Math.PI / 2 + 88, z: 0 });
        // scene, assetsManager = objects.createEendracht({ x: 2, y: 5.4, z: 10.5 }, { x: -Math.PI, y: -Math.PI / 2 + 88, z: 0 });
        // scene, assetsManager = objects.createPlant({ x: 6.5, y: 0, z: 29 }, { x: 0, y: 88, z: 0 });

        scene.onPointerPick = (e, pickInfo) => {
            if (!pickInfo || !pickInfo.pickedMesh ||
                pickInfo.pickedMesh.renderOutline !== true) {
                scene.meshes.forEach(mesh => {
                    mesh.renderOutline = false;
                    if (mesh.metadata && mesh.metadata.isActive) {
                        mesh.metadata.isActive = false;
                    }
                });
            }
        }

        scene.actionManager = new BABYLON.ActionManager(scene);
        // Attach the keyboard listener
        // const keydownAction = new BABYLON.ExecuteCodeAction(
        //   BABYLON.ActionManager.OnKeyDownTrigger,
        //   moveItemWithKey
        // );
        // scene.actionManager.registerAction(keydownAction);

        // Finally load the meshes before rendering the scene
        assetsManager.load();

        return scene;
    };
    window.initFunction = async function () {


        var asyncEngineCreation = async function () {
            try {
                return createDefaultEngine();
            } catch (e) {
                console.log("the available createEngine function failed. Creating the default engine instead");
                return createDefaultEngine();
            }
        }

        window.engine = await asyncEngineCreation();
        if (!engine) throw 'engine should not be null.';
        startRenderLoop(engine, canvas);
        scene = createScene(scene);
        window.scene = scene;
    };

    initFunction().then(() => {
        sceneToRender = scene
    });

    // Resize
    window.addEventListener("resize", function () {
        engine.resize();
    });
    return scene;
}

export { Furniture }; 