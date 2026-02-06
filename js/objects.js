function Objects(scene, assetsManager){
    this.scene = scene ;
    this.assetsManager = assetsManager ;
}

const getModelFileName = gltfUrl => {
    const modelFile = gltfUrl.substring(gltfUrl.lastIndexOf('/') + 1);
    if (!modelFile.includes('.glb') && !modelFile.includes('.gltf')) {
      return '';
    }
    return modelFile;
  };

const getRootUrl = gltfUrl => {
    const rootUrl = gltfUrl.substring(0, gltfUrl.lastIndexOf('/') + 1);
    // if (!rootUrl.includes('https') && !rootUrl.startsWith('./')) {
        if (!rootUrl.includes('https')) {
      return '';
    }
    return rootUrl;
  };

const getGLTFParts = gltfUrl => {
    const rootUrl = getRootUrl(gltfUrl);
    const model = getModelFileName(gltfUrl);
    return {rootUrl, model};
  };

const isNotShadow = m => !m.name.includes('shadow');

const objects = {
        'Couch': "https://secure.img1-fg.wfcdn.com/docresources/0/143/1432314.glb",
        'Rug': "https://secure.img1-fg.wfcdn.com/docresources/25006/106/1068905.glb",
        'Coffe Table': "https://secure.img1-fg.wfcdn.com/docresources/36985/107/1072564.glb",
        'Plant': "https://secure.img1-fg.wfcdn.com/docresources/37308/109/1095939.glb",
        'Bench': "https://secure.img1-fg.wfcdn.com/docresources/0/137/1377430.glb",
        // 'Eendracht': "./assets/eendracht.glb",
    };

    Objects.prototype.createThreeSeatSofa =  function (position, rotation){
        var parentMesh = new BABYLON.Mesh("parentMesh", this.scene);
        parentMesh.position = position;
        parentMesh.rotation = rotation;

        var threeSeatSofa = [];
    threeSeatSofa[0] = BABYLON.MeshBuilder.CreateBox("sofa Base", { width: 6, height: 0.4, depth: 2 }, this.scene);
    threeSeatSofa[0].position = position;
    threeSeatSofa[1] = BABYLON.MeshBuilder.CreateBox("sofa Back", { width: 6, height: 2, depth: 0.4 }, this.scene);
    threeSeatSofa[1].position = new BABYLON.Vector3(position.x, position.y + 0.8, position.z - 1);

    //material
    var threeSofaBaseMat = new BABYLON.StandardMaterial("Sofa base mat", this.scene);
    threeSofaBaseMat.diffuseColor = new BABYLON.Color3.FromHexString("#AF8351");
    threeSofaBaseMat.specularColor = new BABYLON.Color3.Black();
    threeSofaBaseMat.emissiveColor = new BABYLON.Color3.Black();

    //assigning material to the base
    threeSeatSofa[0].material = threeSofaBaseMat;
    threeSeatSofa[1].material = threeSofaBaseMat;

    //Adding Sofa leg
    var threeSofaSeatLeg = [];
    threeSofaSeatLeg[0] = new BABYLON.MeshBuilder.CreateBox("Sofa Legs", { width: .2, height: 0.6, depth: 0.2 });
    threeSofaSeatLeg[0].position = new BABYLON.Vector3(position.x + 2.8, position.y + 0.6, position.z + 0.8);
    threeSofaSeatLeg[0].rotation = rotation

    threeSofaSeatLeg[1] = new BABYLON.MeshBuilder.CreateBox("Sofa Legs", { width: .2, height: 0.6, depth: 0.2 });
    threeSofaSeatLeg[1].position = new BABYLON.Vector3(position.x + 2.8, position.y + 0.6, position.z - 0.9);
    threeSofaSeatLeg[1].rotation = rotation

    threeSofaSeatLeg[2] = new BABYLON.MeshBuilder.CreateBox("Sofa Legs", { width: .2, height: 0.6, depth: 0.2 });
    threeSofaSeatLeg[2].position = new BABYLON.Vector3(position.x - 2.8, position.y + 0.6, position.z + 0.8);
    threeSofaSeatLeg[2].rotation = rotation

    threeSofaSeatLeg[3] = new BABYLON.MeshBuilder.CreateBox("Sofa Legs", { width: .2, height: 0.6, depth: 0.2 });
    threeSofaSeatLeg[3].position = new BABYLON.Vector3(position.x - 2.8, position.y + 0.6, position.z - 0.9);
    threeSofaSeatLeg[3].rotation = rotation
    //material
    var sofaLegMaterial = new BABYLON.StandardMaterial("Leg Material", this.scene);
    sofaLegMaterial.diffuseColor = new BABYLON.Color3.FromHexString("#1C1101");
    sofaLegMaterial.specularcolor = new BABYLON.Color3.Black();
    sofaLegMaterial.emissivecolor = new BABYLON.Color3.Black();

    //assigning material  
    threeSofaSeatLeg[0].material = sofaLegMaterial;
    threeSofaSeatLeg[1].material = sofaLegMaterial;
    threeSofaSeatLeg[2].material = sofaLegMaterial;
    threeSofaSeatLeg[3].material = sofaLegMaterial;
    
    //adding Cushion
    var cushion = [];
    cushion[0] = new BABYLON.MeshBuilder.CreateBox("cushion Seat", { width: 5.8, height: 0.4, depth: 1.8 });
    cushion[0].position = new BABYLON.Vector3(position.x, position.y + 1.4, position.z);
    cushion[0].rotation = rotation
    cushion[1] = new BABYLON.MeshBuilder.CreateBox("cushion Seat", { width: 5.8, height: 1.4, depth: 0.4 });
    cushion[1].position = new BABYLON.Vector3(position.x, position.y + 2.3, position.z - 0.6);
    cushion[1].rotation = rotation

    //cushion material one
    var cushionMat = new BABYLON.StandardMaterial("cushion Material", this.scene);
    cushionMat.diffuseTexture = new BABYLON.Texture("https://i.imgur.com/hCJXuZg.jpg", this.scene);
    cushionMat.bumpTexture = new BABYLON.Texture("https://i.imgur.com/hCJXuZg.jpg", this.scene);
    cushionMat.specularColor = new BABYLON.Color3.Black();
    cushionMat.emissiveColor = new BABYLON.Color3.Black();
    cushionMat.diffuseTexture.uScale = 2.0;
    cushionMat.diffuseTexture.vScale = 2.0;
    cushion[0].material = cushionMat;
    cushion[1].material = cushionMat;
    
    //cushion material two
    var cushionMat2 = new BABYLON.StandardMaterial("cushion Material", this.scene);
    cushionMat2.diffuseTexture = new BABYLON.Texture("https://i.imgur.com/qKOuSyp.jpg", this.scene);
    cushionMat2.bumpTexture = new BABYLON.Texture("https://i.imgur.com/qKOuSyp.jpg", this.scene);
    cushionMat2.specularColor = new BABYLON.Color3.Black();
    cushionMat2.emissiveColor = new BABYLON.Color3.Black();
    cushionMat2.diffuseTexture.uScale = 2.0;
    cushionMat2.diffuseTexture.vScale = 2.0;
    cushion[0].material = cushionMat2;
    cushion[1].material = cushionMat2;
    
    //adding shadows
    var light2 = new BABYLON.PointLight("light2", new BABYLON.Vector3(100, 500, 100), this.scene);
    light2.intensity = 1;
    var shadowGenerator = new BABYLON.ShadowGenerator(1024, light2);
    shadowGenerator.getShadowMap().renderList.push(threeSeatSofa[0]);
    shadowGenerator.getShadowMap().renderList.push(threeSofaSeatLeg[0]);

       //adding gizmos
       /*var threeSeatSofaGizmo = new BABYLON.GizmoManager(scene);
            threeSeatSofaGizmo.positionGizmoEnabled = true;
        //attaching gizmos
            threeSeatSofaGizmo.usePointerToAttachGizmos = true;
            threeSeatSofaGizmo.attachableMeshes = [threeSeatSofa[0,1]];*/
        
        //highlight sofa on Mouse Over
            threeSeatSofa[0,1].actionManager = new BABYLON.ActionManager(this.scene);
            cushion[0,1].actionManager = new BABYLON.ActionManager(this.scene);
            var makeOverOut = function (mesh){
                mesh.actionManager
                .registerAction(
                    new BABYLON.SetValueAction(
                        BABYLON.ActionManager.OnPointerOverTrigger,
                        mesh.material,
                        "emissiveColor",
                        BABYLON.Color3.Blue()
                    )
                );
                mesh.actionManager
                .registerAction(
                    new BABYLON.SetValueAction(
                        BABYLON.ActionManager.OnPointerOutTrigger,
                        mesh.material,
                        "emissiveColor",
                        BABYLON.Color3.Black()
                    )
                );
            }
            makeOverOut(threeSeatSofa[0,1]);
            makeOverOut(cushion[0,1]);

        // return this.createObject('Couch', position, rotation, scaling);
    }
    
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
      
        const {rootUrl, model} = getGLTFParts(gltfUrl);
      
        if (!rootUrl || !model) {
          return false;
        }
      
          const meshTask = assetsManager.addMeshTask(id, '', rootUrl, model);
          // Pass in custom function to call after glb loads
          meshTask.onSuccess = onSuccess;
          // On error, just get rid of any problematic meshes
          meshTask.onError = task => {
            console.error('Error loading mesh:', task.errorObject.message);
              if (task.loadedMeshes && task.loadedMeshes.length > 0) {
                  task.loadedMeshes.forEach(mesh => {
                      mesh.dispose();
                  });
              }
          };
          return meshTask, assetsManager;
      };
    Objects.prototype.createCouch =  function (position, rotation){
        let scaling = new BABYLON.Vector3(1, 1, 1);
        return this.createObject('Couch', position, rotation, scaling);
    }

    Objects.prototype.createRug = function (position, rotation){
        let scaling = new BABYLON.Vector3(1.5, 1.5, 1.5);
        return this.createObject('Rug', position, rotation, scaling);
    }

    Objects.prototype.createCoffeTable = function (position, rotation){
        let scaling = new BABYLON.Vector3(2, 2, 2);
        return this.createObject('Coffe Table', position, rotation, scaling);
    }

    Objects.prototype.createPlant = function (position, rotation){
        let scaling = null;
        return this.createObject('Plant', position, rotation, scaling);
    }

    Objects.prototype.createBench = function (position, rotation){
        let scaling = new BABYLON.Vector3(2, 2, 2);
        return this.createObject('Bench', position, rotation, scaling);
    }

    // Objects.prototype.createEendracht = function (position, rotation){
    //     let scaling = new BABYLON.Vector3(0.02, 0.02, 0.02); // Adjust scaling as needed
    //     return this.createObject('Eendracht', position, rotation, scaling);
    // }

    Objects.prototype.createWallPrint = function(position, rotation){
    // Create a plane mesh with a width and height that matches your wall
    var wall = BABYLON.MeshBuilder.CreatePlane("wall", {width: 10, height: 6}, this.scene);

    // Position the wall so it's facing the camera
    wall.position = position;

    // Rotate the wall so it's standing upright
    wall.rotation = rotation;

    // Load your texture image from an online source
    var texture = new BABYLON.Texture("../assets/tableau1.png", this.scene);

    // Apply the texture to the wall mesh
    wall.material = new BABYLON.StandardMaterial("wallMaterial", this.scene);
    wall.material.diffuseTexture = texture;
    return this.scene, this.assetsManager;
    }

    Objects.prototype.createObject = function(name,objectPosition, objectRotation, scaling){
        const item = 
            {
                name: name,
                gltfUrl: objects[name],
                position: objectPosition,
                rotation: objectRotation
            };
            const {gltfUrl, position, rotation} = item;
            let assetsManager = this.assetsManager;
            const index = 0;
            var mesh = null;
            mesh, assetsManager = addItem({
                assetsManager,
                gltfUrl,
                id: `item${index}`,
                onSuccess: (task) => {
                    const parentName = `parent${index}`;
                    const parentMesh = new BABYLON.Mesh(parentName, this.scene);
                    parentMesh.metadata = {isParent: true, isActive: false};

                    const childMeshes = task.loadedMeshes;

                    const furnitureMeshes = childMeshes.filter(isNotShadow);

                    const itemEventHandlers = [
                        {name: 'onMouseEnter', handler: () => 
                            furnitureMeshes.forEach(
                                furniture => furniture.renderOverlay = true
                            )
                        },
                        {name: 'onMouseLeave', handler: () => 
                            furnitureMeshes.forEach(
                                furniture => furniture.renderOverlay = false
                            )
                        },
                        {name: 'onClick', handler: () => {
                                parentMesh.getChildren().filter(isNotShadow).forEach(m => m.renderOutline = true);
                                parentMesh.metadata.isActive = true;
                                // This sets the clicked mesh to a variable on the window
                                // Open your console and type
                                // activeMesh.getChildren().forEach(m => m.outlineColor = BABYLON.Color3.Blue())
                                // to manipulate it
                                window.activeMesh = parentMesh;
                            }
                        }
                    ];


                    childMeshes.forEach(mesh => {
                        mesh.parent = parentMesh;
                        mesh.metadata = {parentName};
                        if (!mesh.name.includes('shadow')) {
                            mesh.isPickable = true;
                            // attachItemEventHandlers(mesh, itemEventHandlers);
                        }
                        if(scaling)
                            {
                            mesh.scaling = scaling;
                            mesh.position.x -= (mesh.getBoundingInfo().boundingBox.maximum.x - mesh.getBoundingInfo().boundingBox.minimum.x) * 0.5 * (scaling.x - 1);
                            }
                    });

                    parentMesh.position = new BABYLON.Vector3(
                        position.x,
                        position.y,
                        position.z
                    );
                    parentMesh.rotation = new BABYLON.Vector3(
                        rotation.x,
                        rotation.y,
                        rotation.z
                    );

                    furnitureMeshes.forEach(mesh => {
                        mesh.checkCollisions = true; // Enable collisions for the mesh
                    });
                },
            });
            this.assetsManager = assetsManager;
            return this.scene, this.assetsManager;
    }


export {Objects} ; 