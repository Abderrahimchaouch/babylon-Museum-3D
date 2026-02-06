import { NPC } from './npc.js';

class NPCManager {
    constructor(scene) {
        this.scene = scene;
        this.npcs = [];
        this.paintings = [];
        this.entranceArea = {
            min: { x: 0, z: 25 },
            max: { x: 30, z: 30 }
        };
        this.spawnAreas = [];
        this.maxNPCs = 1;
        this.npcCounter = 0;
        
        // Model configuration
        this.modelPaths = [
            "./assets/models/visitor.glb",
            // "./assets/models/visitor1.glb",
            // "./assets/models/visitor2.glb", 
            // "./assets/models/visitor3.glb",
            // "./assets/models/person.glb",
            // "./assets/models/human.glb",
            // null // null will use primitive shapes as fallback
        ];
        
        this.initializeSpawnAreas();
    }
    
    initializeSpawnAreas() {
        // Define safe spawn areas near paintings in the outer entrance (front wall area)
        // These positions are in front of the paintings on the front wall (z≈29.9)
        this.spawnAreas = [
            // In front of the paintings on the front wall - positioned at z≈27 to face the paintings
            { position: new BABYLON.Vector3(28, 0, 27), radius: 1.5 }, // Near NuitEtoilee
            { position: new BABYLON.Vector3(24, 0, 27), radius: 1.5 }, // Near MoulinGalette  
            { position: new BABYLON.Vector3(20, 0, 27), radius: 1.5 }, // Near BarFoliesBergère
            { position: new BABYLON.Vector3(10, 0, 27), radius: 1.5 }, // Near JoueursCartes
            { position: new BABYLON.Vector3(6, 0, 27), radius: 1.5 },  // Near Absinthe
            { position: new BABYLON.Vector3(2, 0, 27), radius: 1.5 },  // Near BoulevardMontmartre
            
            // Additional spots slightly back from the wall
            { position: new BABYLON.Vector3(15, 0, 25), radius: 2 },   // Center area
            { position: new BABYLON.Vector3(8, 0, 25), radius: 1.5 },  // Left side
            { position: new BABYLON.Vector3(22, 0, 25), radius: 1.5 }  // Right side
        ];
        
        console.log("NPC spawn areas configured for outer entrance (front wall paintings)");
    }
    
    addPainting(painting) {
        if (painting && painting.position) {
            this.paintings.push(painting);
        }
    }
    
    addMultiplePaintings(paintings) {
        paintings.forEach(painting => this.addPainting(painting));
    }
    
    getEntrancePaintings() {
        // Filter paintings that are in the entrance area
        return this.paintings.filter(painting => {
            const pos = painting.position;
            return pos.x >= this.entranceArea.min.x && 
                   pos.x <= this.entranceArea.max.x &&
                   pos.z >= this.entranceArea.min.z && 
                   pos.z <= this.entranceArea.max.z;
        });
    }
    
    getRandomPaintingInEntrance() {
        const entrancePaintings = this.getEntrancePaintings();
        if (entrancePaintings.length === 0) {
            // Fallback to any painting if no entrance paintings found
            return this.paintings.length > 0 ? 
                   this.paintings[Math.floor(Math.random() * this.paintings.length)] : 
                   null;
        }
        return entrancePaintings[Math.floor(Math.random() * entrancePaintings.length)];
    }
    
    getRandomSpawnPosition() {
        if (this.spawnAreas.length === 0) {
            // Fallback random position in entrance area
            return new BABYLON.Vector3(
                Math.random() * (this.entranceArea.max.x - this.entranceArea.min.x) + this.entranceArea.min.x,
                0,
                Math.random() * (this.entranceArea.max.z - this.entranceArea.min.z) + this.entranceArea.min.z
            );
        }
        
        const spawnArea = this.spawnAreas[Math.floor(Math.random() * this.spawnAreas.length)];
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * spawnArea.radius;
        
        return new BABYLON.Vector3(
            spawnArea.position.x + Math.cos(angle) * distance,
            0,
            spawnArea.position.z + Math.sin(angle) * distance
        );
    }
    
    getRandomModelPath() {
        // Return a random model path from the available options
        return this.modelPaths[Math.floor(Math.random() * this.modelPaths.length)];
    }
    
    isPositionValid(position) {
        // Check if position is not too close to existing NPCs
        const minDistance = 1.5;
        for (let npc of this.npcs) {
            if (npc.mesh && BABYLON.Vector3.Distance(position, npc.mesh.position) < minDistance) {
                return false;
            }
        }
        
        // Additional checks could include collision detection with walls, etc.
        return true;
    }
    
    spawnNPC(customModelPath = null) {
        if (this.npcs.length >= this.maxNPCs) {
            console.log("Maximum NPCs reached");
            return null;
        }
        
        const targetPainting = this.getRandomPaintingInEntrance();
        if (!targetPainting) {
            console.log("No target painting found for NPC");
            return null;
        }
        
        let position;
        let attempts = 0;
        const maxAttempts = 10;
        
        // Try to find a valid spawn position
        do {
            position = this.getRandomSpawnPosition();
            attempts++;
        } while (!this.isPositionValid(position) && attempts < maxAttempts);
        
        if (attempts >= maxAttempts) {
            console.log("Could not find valid spawn position for NPC");
            return null;
        }
        
        const npcName = `visitor_${this.npcCounter++}`;
        const modelPath = customModelPath || this.getRandomModelPath();
        
        console.log(`Creating NPC ${npcName} with model: ${modelPath || 'primitive shapes'}`);
        
        const npc = new NPC(npcName, this.scene, position, targetPainting, modelPath);
        
        this.npcs.push(npc);
        
        console.log(`Spawned NPC ${npcName} looking at painting at position:`, targetPainting.position);
        
        return npc;
    }
    
    spawnMultipleNPCs(count = 2) {
        const spawnedNPCs = [];
        for (let i = 0; i < count; i++) {
            const npc = this.spawnNPC();
            if (npc) {
                spawnedNPCs.push(npc);
                // Add small delay between spawns to prevent all NPCs from trying to load simultaneously
                setTimeout(() => {}, 500);
            }
        }
        return spawnedNPCs;
    }
    
    spawnNPCWithSpecificModel(modelPath) {
        return this.spawnNPC(modelPath);
    }
    
    moveNPCToRandomPainting(npcIndex) {
        if (npcIndex >= 0 && npcIndex < this.npcs.length) {
            const npc = this.npcs[npcIndex];
            const newTarget = this.getRandomPaintingInEntrance();
            const newPosition = this.getRandomSpawnPosition();
            
            if (newTarget && this.isPositionValid(newPosition)) {
                npc.moveTo(newPosition, newTarget);
            }
        }
    }
    
    removeNPC(npcIndex) {
        if (npcIndex >= 0 && npcIndex < this.npcs.length) {
            const npc = this.npcs[npcIndex];
            npc.dispose();
            this.npcs.splice(npcIndex, 1);
        }
    }
    
    removeAllNPCs() {
        this.npcs.forEach(npc => npc.dispose());
        this.npcs = [];
    }
    
    getNPCCount() {
        return this.npcs.length;
    }
    
    getNPCs() {
        return this.npcs;
    }
    
    // Get NPCs that have successfully loaded their models
    getLoadedNPCs() {
        return this.npcs.filter(npc => npc.isLoaded);
    }
    
    // Add new model paths to the available pool
    addModelPath(modelPath) {
        if (!this.modelPaths.includes(modelPath)) {
            this.modelPaths.push(modelPath);
            console.log(`Added new model path: ${modelPath}`);
        }
    }
    
    // Set custom model paths array
    setModelPaths(modelPathsArray) {
        this.modelPaths = modelPathsArray;
        console.log(`Updated model paths:`, this.modelPaths);
    }
    
    // Debug method to visualize spawn areas
    showSpawnAreas() {
        this.spawnAreas.forEach((area, index) => {
            const marker = BABYLON.MeshBuilder.CreateSphere(`spawn_area_${index}`, {
                diameter: 0.5
            }, this.scene);
            marker.position = area.position.clone();
            marker.position.y = 0.25;
            
            const material = new BABYLON.StandardMaterial(`spawn_area_mat_${index}`, this.scene);
            material.diffuseColor = new BABYLON.Color3(1, 0, 0);
            material.alpha = 0.5;
            marker.material = material;
        });
    }
    
    // Method to update NPC behaviors periodically
    update() {
        // This could include periodic behavior changes, pathfinding updates, etc.
        // For now, individual NPCs handle their own updates
        
        // Occasionally move NPCs to new paintings (very rarely)
        if (Math.random() < 0.0001) { // Very low chance per frame
            const loadedNPCs = this.getLoadedNPCs();
            if (loadedNPCs.length > 0) {
                const randomNPCIndex = Math.floor(Math.random() * this.npcs.length);
                this.moveNPCToRandomPainting(randomNPCIndex);
            }
        }
    }
    
    // Get status information about all NPCs
    getStatus() {
        const loaded = this.getLoadedNPCs().length;
        const total = this.npcs.length;
        return {
            total: total,
            loaded: loaded,
            loading: total - loaded,
            maxNPCs: this.maxNPCs,
            availableSlots: this.maxNPCs - total
        };
    }
    
    dispose() {
        this.removeAllNPCs();
    }
}

export { NPCManager }; 