class NPC {
    constructor(name, scene, position, targetPainting, modelPath = null) {
        this.name = name;
        this.scene = scene;
        this.position = position;
        this.targetPainting = targetPainting;
        this.modelPath = modelPath || "./assets/models/visitor.glb"; // Default model path
        this.mesh = null;
        this.isLooking = false;
        this.observationTime = 0;
        this.maxObservationTime = Math.random() * 10000 + 5000; // 5-15 seconds
        this.movementSpeed = 0.02;
        this.rotationSpeed = 0.05;
        this.isLoaded = false;
        this.bodyParts = {};
        
        this.createNPC();
    }

    createNPC() {
        // Try to load 3D model first, fallback to primitive shapes if loading fails
        this.load3DModel().then(() => {
            this.isLoaded = true;
            this.startBehavior();
            
            // Look at the target painting initially
            if (this.targetPainting) {
                this.lookAtPainting();
            }
        }).catch((error) => {
            console.warn(`Failed to load 3D model for NPC ${this.name}:`, error);
            console.log("Falling back to primitive shapes...");
            this.createPrimitiveNPC();
            this.isLoaded = true;
            this.startBehavior();
            
            // Look at the target painting initially
            if (this.targetPainting) {
                this.lookAtPainting();
            }
        });
    }
    
    async load3DModel() {
        return new Promise((resolve, reject) => {
            // Try different model formats
            const modelPaths = [
                this.modelPath,
                // "./assets/models/visitor.glb",
                // "./assets/models/visitor.babylon",
                // "./assets/models/person.glb",
                // "./assets/models/human.glb"
            ];
            
            this.tryLoadModel(modelPaths, 0, resolve, reject);
        });
    }
    
    tryLoadModel(paths, index, resolve, reject) {
        if (index >= paths.length) {
            reject(new Error("No valid model paths found"));
            return;
        }
        
        const currentPath = paths[index];
        console.log(`Attempting to load NPC model: ${currentPath}`);
        
        BABYLON.SceneLoader.ImportMesh(
            "", // meshNames - empty string means import all meshes
            "", // rootUrl - we'll provide the full path
            currentPath,
            this.scene,
            (meshes, particleSystems, skeletons, animationGroups) => {
                if (meshes.length > 0) {
                    this.setupLoadedModel(meshes, skeletons, animationGroups);
                    resolve();
                } else {
                    // Try next path
                    this.tryLoadModel(paths, index + 1, resolve, reject);
                }
            },
            (progress) => {
                // Loading progress callback
                console.log(`Loading NPC model progress: ${(progress.loaded / progress.total * 100).toFixed(2)}%`);
            },
            (error) => {
                console.warn(`Failed to load model from ${currentPath}:`, error);
                // Try next path
                this.tryLoadModel(paths, index + 1, resolve, reject);
            }
        );
    }
    
    setupLoadedModel(meshes, skeletons, animationGroups) {
        // Create a parent node for the entire NPC
        const npcRoot = new BABYLON.TransformNode(`${this.name}_root`, this.scene);
        
        // Parent all imported meshes to the root
        meshes.forEach(mesh => {
            if (mesh.parent === null) {
                mesh.parent = npcRoot;
            }
        });
        
        // Set up the main mesh reference
        this.mesh = npcRoot;
        
        // Store mesh references for potential animation
        this.bodyParts.group = npcRoot;
        this.bodyParts.meshes = meshes;
        this.bodyParts.skeletons = skeletons;
        this.bodyParts.animationGroups = animationGroups;
        
        // Try to identify body parts by name for targeted animations
        this.identifyBodyParts(meshes);
        
        // Scale the model appropriately - user requested 0.6 scale
        const boundingInfo = this.calculateBoundingBox(meshes);
        const desiredHeight = 1.8; // Desired height in scene units
        const currentHeight = boundingInfo.maximum.y - boundingInfo.minimum.y;
        const baseScale = desiredHeight / currentHeight;
        const finalScale = baseScale * 0.6; // Apply user-requested 0.6 scaling
        
        npcRoot.scaling = new BABYLON.Vector3(finalScale, finalScale, finalScale);
        
        // Fix rotation - models often spawn facing the wrong direction
        // Rotate 180 degrees around Y axis to face the correct direction
        npcRoot.rotation.y = Math.PI;
        
        // Position the NPC
        npcRoot.position = this.position.clone();
        
        // Enable collisions on the main mesh
        if (meshes.length > 0) {
            meshes[0].checkCollisions = true;
        }
        
        // Start any built-in animations
        this.startModelAnimations(animationGroups);
        
        console.log(`Successfully loaded 3D model for NPC ${this.name} with ${meshes.length} meshes`);
        console.log(`Applied scaling: ${finalScale.toFixed(3)} (base: ${baseScale.toFixed(3)} * 0.6)`);
    }
    
    identifyBodyParts(meshes) {
        // Try to identify body parts based on common naming conventions
        meshes.forEach(mesh => {
            const name = mesh.name.toLowerCase();
            
            if (name.includes('head') || name.includes('skull')) {
                this.bodyParts.head = mesh;
            } else if (name.includes('torso') || name.includes('chest') || name.includes('body')) {
                this.bodyParts.torso = mesh;
            } else if (name.includes('left') && (name.includes('arm') || name.includes('hand'))) {
                this.bodyParts.leftArm = mesh;
            } else if (name.includes('right') && (name.includes('arm') || name.includes('hand'))) {
                this.bodyParts.rightArm = mesh;
            } else if (name.includes('left') && (name.includes('leg') || name.includes('foot'))) {
                this.bodyParts.leftLeg = mesh;
            } else if (name.includes('right') && (name.includes('leg') || name.includes('foot'))) {
                this.bodyParts.rightLeg = mesh;
            }
        });
        
        console.log(`Identified body parts for ${this.name}:`, Object.keys(this.bodyParts));
    }
    
    calculateBoundingBox(meshes) {
        let min = new BABYLON.Vector3(Infinity, Infinity, Infinity);
        let max = new BABYLON.Vector3(-Infinity, -Infinity, -Infinity);
        
        meshes.forEach(mesh => {
            const boundingInfo = mesh.getBoundingInfo();
            min = BABYLON.Vector3.Minimize(min, boundingInfo.minimum);
            max = BABYLON.Vector3.Maximize(max, boundingInfo.maximum);
        });
        
        return { minimum: min, maximum: max };
    }
    
    startModelAnimations(animationGroups) {
        if (animationGroups && animationGroups.length > 0) {
            // Look for idle or standing animations
            const idleAnimation = animationGroups.find(group => 
                group.name.toLowerCase().includes('idle') || 
                group.name.toLowerCase().includes('stand') ||
                group.name.toLowerCase().includes('breathing')
            );
            
            if (idleAnimation) {
                idleAnimation.start(true); // Loop the animation
                console.log(`Started idle animation: ${idleAnimation.name}`);
            } else {
                // Start the first animation if no specific idle found
                animationGroups[0].start(true);
                console.log(`Started default animation: ${animationGroups[0].name}`);
            }
        }
    }
    
    createPrimitiveNPC() {
        // Fallback to original primitive shape creation
        console.log(`Creating primitive NPC for ${this.name}`);
        
        // Create NPC body (simple humanoid representation)
        const bodyGroup = new BABYLON.TransformNode(`${this.name}_group`, this.scene);
        
        // Body material with random colors for variety
        const bodyMaterial = new BABYLON.StandardMaterial(`${this.name}_body_mat`, this.scene);
        bodyMaterial.diffuseColor = new BABYLON.Color3(
            Math.random() * 0.5 + 0.3, 
            Math.random() * 0.5 + 0.3, 
            Math.random() * 0.5 + 0.3
        );
        
        // Head material
        const headMaterial = new BABYLON.StandardMaterial(`${this.name}_head_mat`, this.scene);
        headMaterial.diffuseColor = new BABYLON.Color3(0.8, 0.7, 0.6); // Skin tone
        
        // Hair material
        const hairMaterial = new BABYLON.StandardMaterial(`${this.name}_hair_mat`, this.scene);
        const hairColors = [
            new BABYLON.Color3(0.2, 0.1, 0.05), // Brown
            new BABYLON.Color3(0.1, 0.1, 0.1),  // Black
            new BABYLON.Color3(0.6, 0.4, 0.2),  // Blonde
            new BABYLON.Color3(0.4, 0.2, 0.1)   // Auburn
        ];
        hairMaterial.diffuseColor = hairColors[Math.floor(Math.random() * hairColors.length)];
        
        // Create body parts
        
        // Torso
        const torso = BABYLON.MeshBuilder.CreateBox(`${this.name}_torso`, {
            width: 0.6, height: 1, depth: 0.3
        }, this.scene);
        torso.position.y = 1;
        torso.material = bodyMaterial;
        torso.parent = bodyGroup;
        
        // Head
        const head = BABYLON.MeshBuilder.CreateSphere(`${this.name}_head`, {
            diameter: 0.4
        }, this.scene);
        head.position.y = 1.7;
        head.material = headMaterial;
        head.parent = bodyGroup;
        
        // Hair
        const hair = BABYLON.MeshBuilder.CreateSphere(`${this.name}_hair`, {
            diameter: 0.42
        }, this.scene);
        hair.position.y = 1.8;
        hair.position.z = -0.05;
        hair.scaling.y = 0.8;
        hair.material = hairMaterial;
        hair.parent = bodyGroup;
        
        // Arms
        const leftArm = BABYLON.MeshBuilder.CreateBox(`${this.name}_left_arm`, {
            width: 0.2, height: 0.8, depth: 0.2
        }, this.scene);
        leftArm.position.set(-0.4, 1, 0);
        leftArm.material = bodyMaterial;
        leftArm.parent = bodyGroup;
        
        const rightArm = BABYLON.MeshBuilder.CreateBox(`${this.name}_right_arm`, {
            width: 0.2, height: 0.8, depth: 0.2
        }, this.scene);
        rightArm.position.set(0.4, 1, 0);
        rightArm.material = bodyMaterial;
        rightArm.parent = bodyGroup;
        
        // Legs
        const leftLeg = BABYLON.MeshBuilder.CreateBox(`${this.name}_left_leg`, {
            width: 0.25, height: 0.9, depth: 0.25
        }, this.scene);
        leftLeg.position.set(-0.15, 0.45, 0);
        leftLeg.material = bodyMaterial;
        leftLeg.parent = bodyGroup;
        
        const rightLeg = BABYLON.MeshBuilder.CreateBox(`${this.name}_right_leg`, {
            width: 0.25, height: 0.9, depth: 0.25
        }, this.scene);
        rightLeg.position.set(0.15, 0.45, 0);
        rightLeg.material = bodyMaterial;
        rightLeg.parent = bodyGroup;
        
        // Store references for animation
        this.bodyParts = {
            group: bodyGroup,
            head: head,
            torso: torso,
            leftArm: leftArm,
            rightArm: rightArm,
            leftLeg: leftLeg,
            rightLeg: rightLeg
        };
        
        // Position the NPC
        bodyGroup.position = this.position.clone();
        this.mesh = bodyGroup;
        
        // Enable collisions
        torso.checkCollisions = true;
    }
    
    lookAtPainting() {
        if (!this.targetPainting || !this.mesh || !this.isLoaded) return;
        
        const direction = this.targetPainting.position.subtract(this.mesh.position);
        direction.y = 0; // Keep on horizontal plane
        direction.normalize();
        
        const angle = Math.atan2(direction.x, direction.z);
        this.mesh.rotation.y = angle;
        
        // Slight head movement toward painting (if head is identified)
        if (this.bodyParts.head) {
            const headDirection = this.targetPainting.position.subtract(
                this.mesh.position.add(new BABYLON.Vector3(0, 1.7, 0))
            );
            headDirection.normalize();
            const headAngle = Math.atan2(headDirection.y, Math.sqrt(headDirection.x * headDirection.x + headDirection.z * headDirection.z));
            this.bodyParts.head.rotation.x = -headAngle * 0.3; // Subtle head tilt
        }
        
        this.isLooking = true;
    }
    
    startBehavior() {
        // Register for scene render loop
        this.scene.registerBeforeRender(() => {
            this.update();
        });
    }
    
    update() {
        if (!this.mesh || !this.targetPainting || !this.isLoaded) return;
        
        this.observationTime += this.scene.getEngine().getDeltaTime();
        
        // Add subtle idle animations (only if using primitive shapes or if no built-in animations)
        if (!this.bodyParts.animationGroups || this.bodyParts.animationGroups.length === 0) {
            this.addIdleAnimation();
        }
        
        // Occasionally look around slightly
        if (Math.random() < 0.001) { // Very small chance each frame
            this.addSubtleMovement();
        }
        
        // Check if observation time is exceeded
        if (this.observationTime > this.maxObservationTime) {
            // Could implement movement to another painting here
            this.observationTime = 0;
            this.maxObservationTime = Math.random() * 10000 + 5000;
        }
    }
    
    addIdleAnimation() {
        if (!this.isLoaded) return;
        
        const time = this.scene.getEngine().getTimeInFrames() * 0.01;
        
        // Subtle breathing animation (only for primitive shapes)
        if (this.bodyParts.torso && this.bodyParts.torso.scaling) {
            this.bodyParts.torso.scaling.y = 1 + Math.sin(time * 0.5) * 0.02;
        }
        
        // Slight arm sway (only for primitive shapes)
        if (this.bodyParts.leftArm && this.bodyParts.leftArm.rotation) {
            this.bodyParts.leftArm.rotation.x = Math.sin(time * 0.3) * 0.1;
        }
        if (this.bodyParts.rightArm && this.bodyParts.rightArm.rotation) {
            this.bodyParts.rightArm.rotation.x = Math.sin(time * 0.3 + Math.PI) * 0.1;
        }
    }
    
    addSubtleMovement() {
        if (!this.bodyParts.head || !this.isLoaded) return;
        
        // Small random head movements
        const currentRotY = this.bodyParts.head.rotation.y;
        const randomOffset = (Math.random() - 0.5) * 0.3;
        
        // Animate to new position smoothly
        const targetRotY = randomOffset;
        this.bodyParts.head.rotation.y = BABYLON.Scalar.Lerp(currentRotY, targetRotY, 0.02);
        
        // Return to looking at painting after a moment
        setTimeout(() => {
            if (this.bodyParts.head && this.isLoaded) {
                this.bodyParts.head.rotation.y = BABYLON.Scalar.Lerp(this.bodyParts.head.rotation.y, 0, 0.05);
            }
        }, 2000);
    }
    
    moveTo(newPosition, newTarget = null) {
        if (!this.mesh || !this.isLoaded) return;
        
        // Simple movement animation
        const startPos = this.mesh.position.clone();
        const endPos = newPosition.clone();
        let progress = 0;
        
        const moveAnimation = () => {
            progress += this.movementSpeed;
            if (progress >= 1) {
                this.mesh.position = endPos;
                this.position = endPos;
                if (newTarget) {
                    this.targetPainting = newTarget;
                    this.lookAtPainting();
                }
                return;
            }
            
            this.mesh.position = BABYLON.Vector3.Lerp(startPos, endPos, progress);
            this.scene.registerBeforeRender(moveAnimation);
        };
        
        moveAnimation();
    }
    
    dispose() {
        if (this.mesh) {
            this.mesh.dispose();
        }
        
        // Dispose of animation groups if they exist
        if (this.bodyParts.animationGroups) {
            this.bodyParts.animationGroups.forEach(group => {
                group.dispose();
            });
        }
    }
}

export { NPC }; 