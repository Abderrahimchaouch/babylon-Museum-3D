import { Fabrique } from './fabrique.js';
import { Furniture } from './furniture.js';
import { createPointerLock } from './pointerLock.js';

// Audio initialization
let music = new Audio('audio/song.mp3');
let doorOpenClose = new Audio('audio/door.mp3');
let isPlaying = false;

function togglePlayPause() {
    console.log("Toggling audio. Current state: ", isPlaying);
    if (isPlaying) {
        music.pause();
    } else {
        music.play().catch(e => console.error("Error playing audio:", e));
    }
    isPlaying = !isPlaying;
}

window.addEventListener('keydown', function (event) {
    if (event.key === 'e' || event.key === 'E') {
        console.log("E key pressed");
        togglePlayPause();
    }
    
    // NPC Management Controls
    if (event.key === 'n' || event.key === 'N') {
        console.log("N key pressed - Adding new visitor");
        if (window.fabriqueInstance) {
            const newNPC = window.fabriqueInstance.spawnAdditionalNPC();
            if (newNPC) {
                console.log("New visitor added successfully");
            } else {
                console.log("Failed to add visitor (maximum reached or no valid position)");
            }
        }
    }
    
    if (event.key === 'r' || event.key === 'R') {
        console.log("R key pressed - Removing all visitors");
        if (window.fabriqueInstance) {
            window.fabriqueInstance.removeAllNPCs();
            console.log("All visitors removed");
        }
    }
    
    if (event.key === 'm' || event.key === 'M') {
        console.log("M key pressed - Moving random visitor to new painting");
        if (window.fabriqueInstance) {
            window.fabriqueInstance.moveRandomNPCToNewPainting();
            console.log("Random visitor moved to new painting");
        }
    }
    
    // Additional NPC testing controls
    if (event.key === 'p' || event.key === 'P') {
        console.log("P key pressed - Spawning primitive NPC (fallback)");
        if (window.fabriqueInstance) {
            const primitiveNPC = window.fabriqueInstance.spawnNPCWithModel(null);
            if (primitiveNPC) {
                console.log("Primitive NPC spawned successfully");
            } else {
                console.log("Failed to spawn primitive NPC");
            }
        }
    }
    
    if (event.key === 'i' || event.key === 'I') {
        console.log("I key pressed - Getting NPC status information");
        if (window.fabriqueInstance) {
            const status = window.fabriqueInstance.getNPCStatus();
            console.log("NPC Status:", status);
            
            // Display status in overlay
            let overlay = document.getElementById('npc-status-overlay');
            if (!overlay) {
                overlay = document.createElement('div');
                overlay.id = 'npc-status-overlay';
                overlay.style.position = 'fixed';
                overlay.style.top = '60px';
                overlay.style.left = '50%';
                overlay.style.transform = 'translateX(-50%)';
                overlay.style.background = 'rgba(0,0,0,0.8)';
                overlay.style.color = 'white';
                overlay.style.padding = '12px 24px';
                overlay.style.borderRadius = '8px';
                overlay.style.fontSize = '1em';
                overlay.style.zIndex = 10000;
                overlay.style.textAlign = 'center';
                document.body.appendChild(overlay);
            }
            
            if (status) {
                overlay.innerHTML = `
                    <strong>NPC Status</strong><br>
                    Total: ${status.total} | Loaded: ${status.loaded} | Loading: ${status.loading}<br>
                    Available Slots: ${status.availableSlots}/${status.maxNPCs}
                `;
            } else {
                overlay.innerHTML = "<strong>NPC Status: Not Available</strong>";
            }
            
            overlay.style.display = 'block';
            
            // Hide after 4 seconds
            setTimeout(() => {
                overlay.style.display = 'none';
            }, 4000);
        }
    }
});

window.addEventListener("DOMContentLoaded", () => {
    const monde = new Monde();
    const fabrique = new Fabrique(monde);
    const furniture = new Furniture(monde.canvas, monde.scene, monde.engine);

    // Make fabrique instance globally accessible for NPC controls
    window.fabriqueInstance = fabrique;

    fabrique.fabriquer(furniture);
    monde.go();
}
);

function Monde() {
    this.canvas = document.getElementById("renderCanvas");
    this.engine = new BABYLON.Engine(this.canvas, true);
    this.clock = 0.0;

    this.scene = new BABYLON.Scene();
    // this.scene.useRightHandedSystem = true;
    this.scene.gravity = new BABYLON.Vector3(0, -0.1, 0);
    createPointerLock(this.scene);

    this.triggerDistance = 5;

    const that = this;

    window.addEventListener("resize", () => { that.engine.resize(); })
}

window.addEventListener("DOMContentLoaded", () => {
    const monde = new Monde();
    const fabrique = new Fabrique(monde);

    const spherePosition = new BABYLON.Vector3(10, 5, 15); // Change coordinates as needed
    fabrique.createTeleportationSphere(monde.scene, spherePosition);
});


function slideDoorOpen(door, slideDistance, slideAxis) {
    if (door.isOpened) {
        return; // Do not slide again if already opened
    }

    // Play door opening soon
    doorOpenClose.play().catch(e => console.error("Error playing door open audio:", e));

    var slideProperty = "position." + slideAxis; // e.g., "position.x" or "position.z"
    var slideAnimation = new BABYLON.Animation("slide", slideProperty, 30, BABYLON.Animation.ANIMATIONTYPE_FLOAT, BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE);

    var keyFrames = [];
    keyFrames.push({
        frame: 0,
        value: door.position[slideAxis]
    });
    keyFrames.push({
        frame: 50,
        value: door.position[slideAxis] + slideDistance
    });

    slideAnimation.setKeys(keyFrames);
    door.animations = [];
    door.animations.push(slideAnimation);

    scene.beginAnimation(door, 0, 50, false);
    door.isOpened = true; // Set the flag to indicate the door is open
}

function slideDoorClose(door, originalPosition, slideAxis) {
    if (!door.isOpened) {
        return; // Do not close if already closed
    }

    // Play door closing sound
    doorOpenClose.play().catch(e => console.error("Error playing door close audio:", e));

    var slideProperty = "position." + slideAxis;
    var slideAnimation = new BABYLON.Animation("slide", slideProperty, 30, BABYLON.Animation.ANIMATIONTYPE_FLOAT, BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE);

    var keyFrames = [];
    keyFrames.push({
        frame: 0,
        value: door.position[slideAxis]
    });
    keyFrames.push({
        frame: 50,
        value: originalPosition
    });

    slideAnimation.setKeys(keyFrames);
    door.animations = [];
    door.animations.push(slideAnimation);

    scene.beginAnimation(door, 0, 50, false);
    door.isOpened = false; // Set the flag to indicate the door is closed
}

function slideDoorOpenMain(porteGauche, porteDroite, slideDistance) {
    if (porteGauche.isOpened || porteDroite.isOpened) {
        return; // Do not slide again if already opened
    }

    // Slide the left half to the left
    var slideLeftAnimation = new BABYLON.Animation("slideLeft", "position.x", 30, BABYLON.Animation.ANIMATIONTYPE_FLOAT, BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE);
    var leftKeys = [];
    leftKeys.push({ frame: 0, value: porteGauche.position.x });
    leftKeys.push({ frame: 50, value: porteGauche.position.x - slideDistance });
    slideLeftAnimation.setKeys(leftKeys);
    porteGauche.animations = [];
    porteGauche.animations.push(slideLeftAnimation);

    // Slide the right half to the right
    var slideRightAnimation = new BABYLON.Animation("slideRight", "position.x", 30, BABYLON.Animation.ANIMATIONTYPE_FLOAT, BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE);
    var rightKeys = [];
    rightKeys.push({ frame: 0, value: porteDroite.position.x });
    rightKeys.push({ frame: 50, value: porteDroite.position.x + slideDistance });
    slideRightAnimation.setKeys(rightKeys);
    porteDroite.animations = [];
    porteDroite.animations.push(slideRightAnimation);

    // Play door sound
    doorOpenClose.play().catch(e => console.error("Error playing door close audio:", e));

    // Begin animations
    scene.beginAnimation(porteGauche, 0, 50, false);
    scene.beginAnimation(porteDroite, 0, 50, false);

    porteGauche.isOpened = true;
    porteDroite.isOpened = true;
}

function slideDoorCloseMain(porteGauche, porteDroite) {
    if (!porteGauche.isOpened || !porteDroite.isOpened) {
        return; // Do not close if already closed
    }

    // Close the left half
    var closeLeftAnimation = new BABYLON.Animation("closeLeft", "position.x", 30, BABYLON.Animation.ANIMATIONTYPE_FLOAT, BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE);
    var leftKeys = [];
    leftKeys.push({ frame: 0, value: porteGauche.position.x });
    leftKeys.push({ frame: 50, value: porteGauche.originalPositionX });
    closeLeftAnimation.setKeys(leftKeys);
    porteGauche.animations = [];
    porteGauche.animations.push(closeLeftAnimation);

    // Close the right half
    var closeRightAnimation = new BABYLON.Animation("closeRight", "position.x", 30, BABYLON.Animation.ANIMATIONTYPE_FLOAT, BABYLON.Animation.ANIMATIONLOOPMODE_CYCLE);
    var rightKeys = [];
    rightKeys.push({ frame: 0, value: porteDroite.position.x });
    rightKeys.push({ frame: 50, value: porteDroite.originalPositionX });
    closeRightAnimation.setKeys(rightKeys);
    porteDroite.animations = [];
    porteDroite.animations.push(closeRightAnimation);

    // Play door sound
    doorOpenClose.play().catch(e => console.error("Error playing door close audio:", e));

    // Begin animations
    scene.beginAnimation(porteGauche, 0, 50, false);
    scene.beginAnimation(porteDroite, 0, 50, false);

    porteGauche.isOpened = false;
    porteDroite.isOpened = false;
}

Monde.prototype.highlightMesh = function (mesh) {
    // Implement logic to highlight the mesh
    mesh.renderOutline = true;
    mesh.outlineWidth = 0.1;
};

Monde.prototype.clearHighlights = function () {
    // Iterate over all highlightable objects and disable their highlight
    this.scene.meshes.forEach(mesh => {
        if (mesh.isHighlightable) {
            mesh.renderOutline = false;  // Example: Disable outline rendering
        }
    });
};

Monde.prototype.go = function () {
    const that = this;

    this.engine.runRenderLoop(function () {
        const dt = that.engine.getDeltaTime() / 1000.0;
        that.clock += dt;

        // Perform picking operation at the center of the screen
        var pickResult = that.scene.pick(that.scene.getEngine().getRenderWidth() / 2, that.scene.getEngine().getRenderHeight() / 2);

        if (pickResult.hit && pickResult.pickedMesh.isHighlightable) {
            // Highlight the mesh
            that.highlightMesh(pickResult.pickedMesh);
        } else {
            // Clear any existing highlights
            that.clearHighlights();
        }

        that.scene.render();

        // Updated array of door objects
        let doors = [porteGauche, porteDroite, leftRoomDoor, rightRoomDoor];

        doors.forEach(door => {
            let distance = BABYLON.Vector3.Distance(that.scene.activeCamera.position, door.position);
            if (distance < that.triggerDistance) {
                if (!door.isOpened) {
                    if (door === porteGauche || door === porteDroite) {
                        slideDoorOpenMain(porteGauche, porteDroite, 1.3);
                    } else {
                        slideDoorOpen(door, 1.8, 'z'); // Right and left doors slide along the z-axis
                    }
                }
            } else {
                if (door.isOpened) {
                    if (door === porteGauche || door === porteDroite) {
                        slideDoorCloseMain(porteGauche, porteDroite);
                    } else {
                        slideDoorClose(door, door.originalPositionZ, 'z'); // Assuming originalPositionZ is set for these doors
                    }
                }
            }
        });
    });
}