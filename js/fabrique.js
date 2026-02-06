// The axis definition corresponding to our museum
// X: Left to right
// Y: Bottom to top
// Z: Back to front

import { NPC } from './npc.js';
import { NPCManager } from './npcManager.js';

function Fabrique(monde) {
	this.monde = monde;
	this.npcManager = null;
}

Fabrique.prototype.fabriquer = function (furniture) {
	const scene = furniture.create();
	this.monde.scene = scene;
	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ FPS COUNTER	                			  ║
															 ╚════════════════════════════════════════════╝
	*/
	const fpsLabel = document.createElement("div");
	fpsLabel.style.position = "absolute";
	fpsLabel.style.color = "white";
	fpsLabel.style.padding = "10px";
	fpsLabel.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
	fpsLabel.style.top = "10px";
	fpsLabel.style.right = "10px";
	fpsLabel.style.zIndex = 1000;
	document.body.appendChild(fpsLabel);

	scene.registerBeforeRender(() => {
		const fps = scene.getEngine().getFps().toFixed();
		fpsLabel.innerText = `FPS: ${fps}`;
	});

	this.monde.camera = this.creerCamera("camera", {}, scene);

	/* 		 											 	╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━║ MATERIALS	                			  	 ║
															╚════════════════════════════════════════════╝
	*/
	const mat_defaultFloor = this.creerMateriauStandard("mat_defaultf", { texture: "./assets/marble.jpg", uScale: 50, vScale: 50 }, scene);
	const mat_Grass = this.creerMateriauStandard("mat_Grass", { texture: "./assets/grass.jpg", uScale: 35, vScale: 35 }, scene);

	var glassMaterial = new BABYLON.StandardMaterial("glassMat", scene);
	glassMaterial.diffuseTexture = new BABYLON.Texture("./assets/plastic.jpg", scene); // Replace with your glass texture path
	glassMaterial.alpha = 0.6; // 0 is fully transparent, 1 is fully opaque
	glassMaterial.backFaceCulling = false; // Render both sides of the surface

	var fenceMaterial = new BABYLON.PBRMaterial("fenceMat", scene);
	fenceMaterial.albedoTexture = new BABYLON.Texture("./assets/fence.png", scene);
	fenceMaterial.albedoTexture.uScale = 7;
	fenceMaterial.albedoTexture.vScale = 1;
	fenceMaterial.alpha = 1; // 0 is fully transparent, 1 is fully opaque
	fenceMaterial.backFaceCulling = false; // Render both sides of the surface
	fenceMaterial.albedoTexture.hasAlpha = true;
	fenceMaterial.transparencyMode = BABYLON.PBRMaterial.MATERIAL_ALPHATEST;
	fenceMaterial.metallic = 0;

	const flowers = this.creerMateriauStandard("flowers", { texture: "./assets/flowers2.png" }, scene);

	var glassMaterialLedge = this.creerMateriauStandard("glassMatLedge", { texture: "./assets/stainedGlass.jpg" }, scene);
	glassMaterialLedge.alpha = 0.6;
	glassMaterialLedge.reflectivityColor = new BABYLON.Color3(0.2, 0.2, 0.5);

	var frame = new BABYLON.PBRMaterial("frame", scene);
	frame.albedoTexture = new BABYLON.Texture("./assets/frame.png", scene);
	frame.alpha = 1; // 0 is fully transparent, 1 is fully opaque
	frame.backFaceCulling = false; // Render both sides of the surface
	frame.albedoTexture.hasAlpha = true;
	frame.transparencyMode = BABYLON.PBRMaterial.MATERIAL_ALPHATEST;
	frame.metallic = 0;
	// prevent the frame from being shiny
	frame.reflectivityColor = new BABYLON.Color3(0.2, 0.2, 0.5);

	var doorFrame = new BABYLON.PBRMaterial("doorFrame", scene);
	doorFrame.albedoTexture = new BABYLON.Texture("./assets/doorFrame.png", scene);
	doorFrame.alpha = 1; // 0 is fully transparent, 1 is fully opaque
	doorFrame.backFaceCulling = false; // Render both sides of the surface
	doorFrame.albedoTexture.hasAlpha = true;
	doorFrame.transparencyMode = BABYLON.PBRMaterial.MATERIAL_ALPHATEST;
	doorFrame.metallic = 0;

	const materiau2 = this.creerMateriauStandard("mat_sol", { texture: "./assets/wooden_floor.jpeg", uScale: 10, vScale: 10 }, scene);
	const materiau3 = this.creerMateriauStandard("mat3", { texture: "./assets/wall.png", uScale: 3, vScale: 2 }, scene);
	const materiau3r = this.creerMateriauStandard("mat3", { texture: "./assets/wall2.png", uScale: 3, vScale: 2 }, scene);

	const materiau35 = this.creerMateriauStandard("mat3", { texture: "./assets/wall.png", uScale: 3, vScale: 1 }, scene);
	const materiau36 = this.creerMateriauStandard("mat3", { texture: "./assets/wall.png", uScale: 1.5, vScale: 1 }, scene);
	const materiau37 = this.creerMateriauStandard("mat3", { texture: "./assets/ceiling.jpg", uScale: 1.5, vScale: 1 }, scene);

	const materiau4 = this.creerMateriauStandard("mat4", { texture: "./assets/wood_floor.png", uScale: 10, vScale: 5 }, scene);
	const materiau5 = this.creerMateriauStandard("mat5", { texture: "./assets/inner_wall.jpg" }, scene);
	const materiau5large = this.creerMateriauStandard("mat5", { texture: "./assets/inner_wallLarge.jpg" }, scene);
	materiau5large.backFaceCulling = true;
	const materiau6 = this.creerMateriauStandard("mat6", { texture: "./assets/white_wall.png" }, scene);

	var glass = this.creerMateriauStandard("glass", { texture: "./assets/dotted_glass.png", uScale: 2, vScale: 1 }, scene);
	glass.indexOfRefraction = 0.52;
	glass.alpha = 0.5;
	glass.directIntensity = 0.0;
	glass.environmentIntensity = 0.7;
	glass.cameraExposure = 0.66;
	glass.cameraContrast = 1.66;
	glass.microSurface = 1;
	glass.reflectivityColor = new BABYLON.Color3(0.2, 0.2, 0.5);
	glass.albedoColor = new BABYLON.Color3(0.95, 0.95, 0.95);
	glass.backFaceCulling = false;

	var clearGlass = this.creerMateriauStandard("glass", {}, scene);
	clearGlass.indexOfRefraction = 0.52;
	clearGlass.alpha = 0.3;
	clearGlass.albedoColor = new BABYLON.Color3(0.95, 0.95, 0.95);
	clearGlass.reflectivityColor = new BABYLON.Color3(0.2, 0.2, 0.5);
	clearGlass.specularColor = new BABYLON.Color3(0.2, 0.2, 0.5);

	var weed = new BABYLON.PBRMaterial("weed", scene);
	weed.albedoTexture = new BABYLON.Texture("./assets/hangingVine.png");
	weed.albedoTexture.hasAlpha = true;
	weed.transparencyMode = BABYLON.PBRMaterial.MATERIAL_ALPHATEST;
	weed.metallic = 0;

	var weed2 = new BABYLON.PBRMaterial("weed2", scene);
	weed2.albedoTexture = new BABYLON.Texture("./assets/hangingVine-modified.png");
	weed2.albedoTexture.hasAlpha = true;
	weed2.transparencyMode = BABYLON.PBRMaterial.MATERIAL_ALPHATEST;
	weed2.metallic = 0;

	const ciel = this.creerCiel("ciel", {}, scene);
	const light1 = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(15, 7, 15), this.monde.scene);
	light1.intensity = 0.9;

	const light2 = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(15 + 7.5, 9.5, 7.5), this.monde.scene);
	light2.intensity = 0.9;

	const light3 = new BABYLON.HemisphericLight("light", new BABYLON.Vector3(15 + 7.5, 9.5, 15 + 7.5), this.monde.scene);
	light2.intensity = 0.9;




	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ OUTER WALLS	                			  ║
															 ╚════════════════════════════════════════════╝
	*/
	// Plafond / Ceiling
	const plafond = this.creerCloison("plafond", 30, 30, { materiau: materiau6 }, scene);
	plafond.rotation.x = Math.PI / 2;
	plafond.position.y = 10;
	plafond.position.x = 15

	// Back Wall
	const mur1 = this.creerCloisonDoubleFace("wall-i", 10, 30.1, { materiau1: materiau3r, materiau2: materiau6, WallPosX: 15, WallPosY: 10 }, scene);

	// Left Wall
	const mur2 = this.creerCloisonTrouéeDoubleFace("wall-2", 10, 30.1, 4.2, 7.5, -8.8, 2.3, { materiau1: materiau3r, materiau2: materiau6, WallPosZ: 15, WallRotY: Math.PI / 2 }, scene);

	const windowLeft = BABYLON.MeshBuilder.CreatePlane("windowLeft", { width: 7.5, height: 4.2, sideOrientation: BABYLON.Mesh.DOUBLESIDE }, scene);
	windowLeft.material = glassMaterialLedge;
	windowLeft.rotation.y = Math.PI * 3 / 2;
	windowLeft.rotation.z = Math.PI;
	windowLeft.position.y = 7.3;
	windowLeft.position.z = 23.8;

	// const frameLeft = this.creerCloison("windowLeft", 4.2, 7.5, { materiau: frame }, scene);
	// frameLeft.rotation.y = Math.PI * 3 / 2;
	// frameLeft.rotation.z = Math.PI;
	// frameLeft.position.y = 9.4;
	// frameLeft.position.z = 23.8;

	// Front Wall
	const mur3 = this.creerCloisonTrouéeDoubleFace("wall-3", 10, 30.1, 3, 3.5, 0, -3.5, { materiau1: materiau6, materiau2: materiau3, WallPosX: 15, WallPosZ: 30 }, scene);
	const innerDoorFrame1 = BABYLON.MeshBuilder.CreatePlane("doorFrame1", { width: 4.7, height: 3.5, sideOrientation: BABYLON.Mesh.DOUBLESIDE }, scene);
	innerDoorFrame1.material = doorFrame;
	innerDoorFrame1.position.x = 15;
	innerDoorFrame1.position.y = 1.7;
	innerDoorFrame1.position.z = 29.9;

	// Right Wall
	const mur4 = this.creerCloisonTrouéeDoubleFace("wall-4", 10, 30.1, 4.2, 7.5, 8.8, 2.3, { materiau1: materiau6, materiau2: materiau3r, WallPosX: 30, WallPosZ: 15, WallRotY: Math.PI * 3 / 2 }, scene);

	const windowRight = BABYLON.MeshBuilder.CreatePlane("windowLeft", { width: 7.5, height: 4.2, sideOrientation: BABYLON.Mesh.DOUBLESIDE }, scene);
	windowRight.material = glassMaterialLedge;
	windowRight.rotation.y = Math.PI / 2;
	windowRight.position.y = 7.3;
	windowRight.position.z = 23.8;
	windowRight.position.x = 30;

	// const frameRight = this.creerCloison("windowRight", 4.2, 7.5, { materiau: frame }, scene);
	// frameRight.rotation.y = Math.PI / 2;
	// frameRight.position.y = 5.2;
	// frameRight.position.z = 23.8;
	// frameRight.position.x = 30;

	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ INNER WALLS	                			  ║
															 ╚════════════════════════════════════════════╝
	*/
	//Main Wall
	const innerWall1 = this.creerCloisonTrouéeDoubleFace("wall-hall", 5, 30, 3.5, 3.5, 0, -1.25, { materiau1: materiau5large, materiau2: materiau35, WallPosX: 15, WallPosZ: 15 }, scene);

	const innerDoorFrame = BABYLON.MeshBuilder.CreatePlane("doorFrame1", { width: 4.7, height: 3.5, sideOrientation: BABYLON.Mesh.DOUBLESIDE }, scene);
	innerDoorFrame.material = doorFrame;
	innerDoorFrame.position.x = 14.9;
	innerDoorFrame.position.y = 1.7;
	innerDoorFrame.position.z = 14.9;

	//Upper Wall Right
	// const innerWall2 = this.creerCloisonTrouée("wall-halltop", 5, 15, 4, 5, 5, -0.5, { materiau: materiau3 }, scene);
	// innerWall2.position.z = 15;
	// innerWall2.position.x = 22.5;
	// innerWall2.position.y = 5;

	//Upper Wall Left
	// const innerWall3 = this.creerCloisonTrouée("wall-halltop", 5, 15, 4, 5, -5, -0.5, { materiau: materiau3 }, scene);
	// innerWall3.position.z = 15;
	// innerWall3.position.x = 7.5;
	// innerWall3.position.y = 5;

	//Right Room
	const innerWall4 = this.creerCloisonTrouée("wall-3", 5, 15, 3, 2, 0, -1.5, { materiau: materiau36 }, scene);
	innerWall4.rotation.y = Math.PI / 2;
	innerWall4.position.z = 7.5;
	innerWall4.position.x = 20;

	//Left Room
	const innerWall5 = this.creerCloisonTrouée("wall-3", 5, 15, 3, 2, 0, -1.5, { materiau: materiau36 }, scene);
	innerWall5.rotation.y = Math.PI / 2;
	innerWall5.position.z = 7.5;
	innerWall5.position.x = 10;
	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ DOORS	 		               			  ║
															 ╚════════════════════════════════════════════╝
	*/

	// Entrance Door
	let { porteGaucheEntrance, porteDroiteEntrance } = this.creerPorteMain("entranceDoor", {
		width: 3.5,
		height: 3,
		position: new BABYLON.Vector3(15, 3 / 2, 30),
		texturePathRight: "./assets/doorRight.png",
		texturePathLeft: "./assets/doorLeft.png"
	}, scene);

	// Main Door
	let { porteGauche, porteDroite } = this.creerPorteMain("mainDoor", {
		width: 3.5,
		height: 3,
		position: new BABYLON.Vector3(15, 3 / 2, 15),
		texturePathRight: "./assets/doorRight.png",
		texturePathLeft: "./assets/doorLeft.png"
	}, scene);

	// Store the original positions
	porteGauche.originalPositionX = porteGauche.position.x;
	porteDroite.originalPositionX = porteDroite.position.x;

	// Assign them to global variables for easy access
	window.porteGauche = porteGauche;
	window.porteDroite = porteDroite;

	// Left Room Door
	window.leftRoomDoor = this.creerPorte("leftRoomDoor", {
		width: 2,
		height: 3,
		position: new BABYLON.Vector3(10, 1, 7.5),
		texturePath: "./assets/door2.jpg"
	}, scene);
	leftRoomDoor.rotation.y = Math.PI / 2; //90 degrees
	leftRoomDoor.originalPositionZ = leftRoomDoor.position.z;

	// Right Room Door
	window.rightRoomDoor = this.creerPorte("rightRoomDoor", {
		width: 2,
		height: 3,
		position: new BABYLON.Vector3(20, 1, 7.5),
		texturePath: "./assets/door2.jpg"
	}, scene);
	rightRoomDoor.rotation.y = Math.PI / 2; //90 degrees
	rightRoomDoor.originalPositionZ = rightRoomDoor.position.z;
	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ DOOR HANDLES	    	           			  ║
															 ╚════════════════════════════════════════════╝
	*/
	// Main Door Handles
	let handleOptionsGauche = {
		width: 0.1,
		height: 0.4,
		depth: 0.1,
		position: {
			x: 0.65, // Left handle towards the right edge of the left door half
			y: 0.3,
			z: 0
		},
		material: new BABYLON.StandardMaterial("handleMatGauche", scene)
	};

	let handleOptionsDroite = {
		width: 0.1,
		height: 0.4,
		depth: 0.1,
		position: {
			x: -0.65, // Right handle towards the left edge of the right door half
			y: 0.3,
			z: 0
		},
		material: new BABYLON.StandardMaterial("handleMatDroite", scene)
	};

	// this.addDoorHandle(porteGauche, handleOptionsGauche, scene);
	// this.addDoorHandle(porteDroite, handleOptionsDroite, scene);

	// Left Room Door Handle
	let handleLeftRoom = {
		width: 0.1,
		height: 0.4,
		depth: 0.1,
		position: { x: 0.9, y: 0.3, z: 0 }, // Adjust x and z to fit the door's dimensions
		material: new BABYLON.StandardMaterial("doorHandleMaterial", scene)
	};
	this.addDoorHandle(leftRoomDoor, handleLeftRoom, scene);

	// Right Room Door Handle
	let handleRightRoom = {
		width: 0.1,
		height: 0.4,
		depth: 0.1,
		position: { x: 0.9, y: 0.3, z: 0 }, // Adjust x and z to fit the door's dimensions
		material: new BABYLON.StandardMaterial("doorHandleMaterial", scene)
	};
	this.addDoorHandle(rightRoomDoor, handleRightRoom, scene);

	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ FOUNTAIN		 		               		  ║
															 ╚════════════════════════════════════════════╝
	*/
	this.creerFontaine(scene);

	

	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ LOGO	 		               		 		  ║
															 ╚════════════════════════════════════════════╝
	*/
	// Billboard logo
	const logoPosition = new BABYLON.Vector3(15, 7, 15); // Adjust x, y, z as needed
	const logoSize = { width: 3, height: 3 }; // Adjust width and height as needed
	const isBillboard = true;
	const path = "./assets/logo/logo.png";
	this.addLogo(scene, logoPosition, logoSize, path, isBillboard);

	// Wall logo TOP
	const wallLogoPosition = new BABYLON.Vector3(15, 7.55, 29.9); // Adjust x, y, z as needed
	const wallLogoSize = { width: 3, height: 3 }; // Adjust width and height as needed
	const isNotBillboard = false;
	const pathWall = "./assets/logo/LogoWall.png";
	this.addLogo(scene, wallLogoPosition, wallLogoSize, pathWall, isNotBillboard);

	// Wall logo Bottom
	const wallLogoBPosition = new BABYLON.Vector3(15, 2.2, 0.1); // Adjust x, y, z as needed
	const wallLogoBSize = { width: 2.7, height: 2.7 }; // Adjust width and height as needed
	const pathWallB = "./assets/logo/LogoWallBottom.png";
	let logowall = this.addLogo(scene, wallLogoBPosition, wallLogoBSize, pathWallB, isNotBillboard);
	logowall.rotation.y = Math.PI;

	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ NPC SYSTEM INITIALIZATION   			  ║
															 ╚════════════════════════════════════════════╝
	*/
	// Initialize NPC Manager
	this.npcManager = new NPCManager(scene);

	// We'll add paintings to the NPC manager after they're created below
	// This will be done after the painting creation sections

	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ PAINTINGS	 		               		  ║
															 ╚════════════════════════════════════════════╝
		---------------------
		HALL PAINTINGS - LEFT
		---------------------
	*/
	let NuitEtoileeOptions = {
		width: 3, // Width of the painting
		height: 2, // Height of the painting
		position: new BABYLON.Vector3(28, 3, 30 - 0.1),
		texturePath: "./assets/Paintings/NuitEtoilee.jpg",
		title: "La Nuit étoilée | Vincent van Gogh (1889)",
		description: "Un paysage nocturne vibrant avec des tourbillons dans le ciel étoilé au-dessus d'un village endormi."
	};

	let NuitEtoilee = this.createPainting("paint_NuitEtoilee", NuitEtoileeOptions, scene);
	// myPaintingFront.rotation.y = Math.PI * 3 / 2; // Rotate the painting to face the front wall

	NuitEtoilee.actionManager = new BABYLON.ActionManager(scene);
	NuitEtoilee.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${NuitEtoileeOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = NuitEtoileeOptions.title + ". " + NuitEtoileeOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let MoulinGaletteOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(24, 3, 30 - 0.1),
		texturePath: "./assets/Paintings/MoulinGalette.jpg",
		title: "Le Bal du Moulin de la Galette | Pierre-Auguste Renoir (1876)",
		description: "Une scène animée d'une danse en plein air à Montmartre, capturant l'esprit joyeux de la vie parisienne."
	};

	let MoulinGalette = this.createPainting("paint_MoulinGalette", MoulinGaletteOptions, scene);

	MoulinGalette.actionManager = new BABYLON.ActionManager(scene);
	MoulinGalette.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${MoulinGaletteOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = MoulinGaletteOptions.title + ". " + MoulinGaletteOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);


	let BarFoliesBergèreOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(20, 3, 30 - 0.1),
		texturePath: "./assets/Paintings/BarAuxFoliesBergere.jpg",
		title: "Un bar aux Folies-Bergère | Édouard Manet (1882)",
		description: "Une serveuse pensive dans un bar parisien, avec une composition riche en détails et en réflexions."
	};

	let BarFoliesBergère = this.createPainting("paint_BarAuxFolies", BarFoliesBergèreOptions, scene);
	
	// Add click handling to the painting
	BarFoliesBergère.actionManager = new BABYLON.ActionManager(scene);
	BarFoliesBergère.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${BarFoliesBergèreOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = BarFoliesBergèreOptions.title + ". " + BarFoliesBergèreOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	/* 
		----------------------
		HALL PAINTINGS - RIGHT
		----------------------
	*/
	let JoueursCartesOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(10, 3, 30 - 0.1),
		texturePath: "./assets/Paintings/JoueursDesCartes.jpg",
		title: "Les Joueurs de cartes | Paul Cézanne (1890-1892)",
		description: "Hommes absorbés par un jeu de cartes, représentés avec des formes solides et une palette sobre."
	};

	let JoueursCartes = this.createPainting("paint_JoueursDesCartes", JoueursCartesOptions, scene);

	JoueursCartes.actionManager = new BABYLON.ActionManager(scene);
	JoueursCartes.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${JoueursCartesOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = JoueursCartesOptions.title + ". " + JoueursCartesOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let AbsintheOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(6, 3, 30 - 0.1),
		texturePath: "./assets/Paintings/Absinthe.jpg",
		title: "L'Absinthe | Edgar Degas (1876)",
		description: "Deux figures solitaires dans un café, évoquant la mélancolie et l'isolement urbains."
	};

	let Absinthe = this.createPainting("paint_Absinthe", AbsintheOptions, scene);

	Absinthe.actionManager = new BABYLON.ActionManager(scene);
	Absinthe.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${AbsintheOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = AbsintheOptions.title + ". " + AbsintheOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);

	let BoulevardMontmartreOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(2, 3, 30 - 0.1),
		texturePath: "./assets/Paintings/BoulevardMontmartre.jpg",
		title: "Le Boulevard Montmartre, matinée de printemps par Camille Pissarro (1897)",
		description: "Une vue animée du Boulevard Montmartre à Paris, capturant l'effervescence de la vie urbaine avec des passants et des calèches sur une avenue bordée d'arbres en fleurs, typique du style impressionniste de Pissarro."
	};

	let BoulevardMontmartre = this.createPainting("paint_MoulinGalette", BoulevardMontmartreOptions, scene);
	BoulevardMontmartre.actionManager = new BABYLON.ActionManager(scene);
	BoulevardMontmartre.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${BoulevardMontmartreOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = BoulevardMontmartreOptions.title + ". " + BoulevardMontmartreOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	/* 
		---------------------------
		RIGH PAINTINGS - FRONT WALL
		---------------------------
	*/
	let LesCoquelicotsOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(8, 2.3, 15.2),
		texturePath: "./assets/Paintings/LesCoquelicots.jpg",
		title: "Les coquelicots | Claude Monet (1873)",
		description: "Un champ lumineux de coquelicots avec des figures en promenade, typique de l'impressionnisme de Monet."
	};

	let LesCoquelicots = this.createPainting("paint_LesCoquelicots", LesCoquelicotsOptions, scene);
	LesCoquelicots.rotation.y = Math.PI;

	LesCoquelicots.actionManager = new BABYLON.ActionManager(scene);
	LesCoquelicots.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${LesCoquelicotsOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = LesCoquelicotsOptions.title + ". " + LesCoquelicotsOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);

	let CafeDeNuitOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(22.1, 2.3, 15.2),
		texturePath: "./assets/Paintings/CafeDeNuit.jpg",
		title: "Le Café de nuit | Vincent van Gogh (1888)",
		description: "Un intérieur de café la nuit, avec des couleurs vives et une ambiance intense."
	};

	let CafeDeNuit = this.createPainting("paint_CafeDeNuit", CafeDeNuitOptions, scene);
	CafeDeNuit.rotation.y = Math.PI;
	CafeDeNuit.actionManager = new BABYLON.ActionManager(scene);
	CafeDeNuit.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${CafeDeNuitOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = CafeDeNuitOptions.title + ". " + CafeDeNuitOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);

	/* 
		---------------------------------
		INNER ROOMS PAINTINGS - LEFT ROOM
		---------------------------------
	*/

	let FemmeOmbrelleOptions = {
		width: 2,
		height: 3,
		position: new BABYLON.Vector3(2, 2.4, 0.1),
		texturePath: "./assets/Paintings/FemmeOmbrelle.jpg",
		title: "Femme à l'ombrelle | Claude Monet (1886)",
		description: "Une femme élégante avec une ombrelle, contre un ciel bleu, représentant la légèreté et l'élégance."
	};
	let FemmeOmbrelle = this.createPainting("paint_FemmeOmbrelle", FemmeOmbrelleOptions, scene);
	FemmeOmbrelle.rotation.y = Math.PI;

	FemmeOmbrelle.actionManager = new BABYLON.ActionManager(scene);
	FemmeOmbrelle.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${FemmeOmbrelleOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = FemmeOmbrelleOptions.title + ". " + FemmeOmbrelleOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);

	let LeCirqueOptions = {
		width: 2,
		height: 3,
		position: new BABYLON.Vector3(8, 2.4, 0.1),
		texturePath: "./assets/Paintings/LeCirque.jpg",
		title: "Le Cirque | Georges Seurat (1891).",
		description: "Une scène de cirque colorée et dynamique, illustrant le style pointilliste de Seurat."
	};
	let LeCirque = this.createPainting("paint_LeCirque", LeCirqueOptions, scene);
	LeCirque.rotation.y = Math.PI;

	LeCirque.actionManager = new BABYLON.ActionManager(scene);
	LeCirque.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${LeCirqueOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = LeCirqueOptions.title + ". " + LeCirqueOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let PortMarseilleOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(9.9, 2.3, 3.3),
		texturePath: "./assets/Paintings/PortMarseille.jpg",
		title: "Le Port de Marseille | Paul Signac (1905).",
		description: "Vue du port vibrant de Marseille, avec une utilisation lumineuse des couleurs."
	};
	let PortMarseille = this.createPainting("paint_PortMarseille", PortMarseilleOptions, scene);
	PortMarseille.rotation.y = -3 * Math.PI / 2 // 1.5 turns

	PortMarseille.actionManager = new BABYLON.ActionManager(scene);
	PortMarseille.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${PortMarseilleOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = PortMarseilleOptions.title + ". " + PortMarseilleOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);

	let JardinArtisteOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(9.9, 2.3, 11.5),
		texturePath: "./assets/Paintings/JardinArtiste.jpg",
		title: "Le Jardin de l'artiste à Giverny | Claude Monet (1900).",
		description: "Un aperçu du jardin fleuri et coloré de Monet, capturant la lumière et l'ombre."
	};
	let JardinArtiste = this.createPainting("paint_JardinArtiste", JardinArtisteOptions, scene);
	JardinArtiste.rotation.y = -3 * Math.PI / 2
	JardinArtiste.actionManager = new BABYLON.ActionManager(scene);
	JardinArtiste.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${JardinArtisteOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = JardinArtisteOptions.title + ". " + JardinArtisteOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let LeChahutOptions = {
		width: 2.2,
		height: 2.9,
		position: new BABYLON.Vector3(8.5, 2.4, 14.9),
		texturePath: "./assets/Paintings/LeChahut.jpeg",
		title: "Le Chahut | Georges Seurat (1889-1890).",
		description: "Une scène de cabaret avec des danseurs, caractérisée par la technique pointilliste."
	};
	let LeChahut = this.createPainting("paint_Chahut", LeChahutOptions, scene);

	LeChahut.actionManager = new BABYLON.ActionManager(scene);
	LeChahut.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${LeChahutOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = LeChahutOptions.title + ". " + LeChahutOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);

	let ImpressionSoleilOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(5, 2.3, 14.9),
		texturePath: "./assets/Paintings/ImpressionSoleil.jpg",
		title: "Impression, soleil levant | Claude Monet (1872)",
		description: "Le tableau qui a donné son nom à l'Impressionnisme, montrant un lever de soleil brumeux sur Le Havre."
	};
	let ImpressionSoleil = this.createPainting("paint_ImpressionSoleil", ImpressionSoleilOptions, scene);

	ImpressionSoleil.actionManager = new BABYLON.ActionManager(scene);
	ImpressionSoleil.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${ImpressionSoleilOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = ImpressionSoleilOptions.title + ". " + ImpressionSoleilOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);

	let ParisienneOptions = {
		width: 2,
		height: 3,
		position: new BABYLON.Vector3(1.5, 2.4, 14.9),
		texturePath: "./assets/Paintings/Parisienne.jpg",
		title: "La Parisienne | Pierre-Auguste Renoir (1874).",
		description: "Un portrait charmant d'une femme parisienne élégante."
	};
	let Parisienne = this.createPainting("paint_Parisienne", ParisienneOptions, scene);
	Parisienne.actionManager = new BABYLON.ActionManager(scene);
	Parisienne.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${ParisienneOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = ParisienneOptions.title + ". " + ParisienneOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let DanseAuMoulinRougeOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(0.1, 2.3, 12),
		texturePath: "./assets/Paintings/DanseAuMoulinRouge.jpg",
		title: "Le Moulin Rouge | Henri de Toulouse-Lautrec (1899).",
		description: "Une représentation vibrante du célèbre cabaret parisien, avec des figures expressives."
	};
	let DanseAuMoulinRouge = this.createPainting("paint_DanseAuMoulinRouge", DanseAuMoulinRougeOptions, scene);
	DanseAuMoulinRouge.rotation.y = 3 * Math.PI / 2
	DanseAuMoulinRouge.actionManager = new BABYLON.ActionManager(scene);
	DanseAuMoulinRouge.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${DanseAuMoulinRougeOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = DanseAuMoulinRougeOptions.title + ". " + DanseAuMoulinRougeOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let GrandsBoulevardsOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(0.1, 2.3, 7.5),
		texturePath: "./assets/Paintings/GrandsBoulevards.jpg",
		title: "Les Grands Boulvards | Jean Béraud (1849).",
		description: "Une scène de la vie quotidienne sur les grands boulevards de Paris, détaillée et animée."
	};
	let GrandsBoulevards = this.createPainting("paint_GrandsBoulevard", GrandsBoulevardsOptions, scene);
	GrandsBoulevards.rotation.y = 3 * Math.PI / 2
	GrandsBoulevards.actionManager = new BABYLON.ActionManager(scene);
	GrandsBoulevards.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${GrandsBoulevardsOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = GrandsBoulevardsOptions.title + ". " + GrandsBoulevardsOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let DejeunerHerbeOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(0.1, 2.3, 3),
		texturePath: "./assets/Paintings/DejeunerHerbe.jpg",
		title: "Le Déjeuner sur l'herbe | Henri Fantin-Latour (1863).",
		description: "Une élégante assemblée pique-niquant en pleine nature, capturée avec un réalisme fin et détaillé."
	};
	let DejeunerHerbe = this.createPainting("paint_DejeunerHerbe", DejeunerHerbeOptions, scene);
	DejeunerHerbe.rotation.y = 3 * Math.PI / 2
	DejeunerHerbe.actionManager = new BABYLON.ActionManager(scene);
	DejeunerHerbe.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${DejeunerHerbeOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = DejeunerHerbeOptions.title + ". " + DejeunerHerbeOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	/* 
		---------------------------------
		INNER ROOMS PAINTINGS - RIGHT ROOM
		---------------------------------
	*/
	let PontEuropeOptions = {
		width: 2.5,
		height: 2.5,
		position: new BABYLON.Vector3(22, 2.2, 0.1),
		texturePath: "./assets/Paintings/PontEurope.jpg",
		title: "Le pont de l'Europe | Gustave Caillebotte.",
		description: "Cette œuvre montre une vue du pont de l'Europe à Paris, avec des figures humaines traversant le pont. Caillebotte utilise une perspective audacieuse et un cadrage innovant pour capturer l'urbanisme moderne."
	};
	let PontEurope = this.createPainting("paint_PontEurope", PontEuropeOptions, scene);
	PontEurope.rotation.y = Math.PI;
	PontEurope.actionManager = new BABYLON.ActionManager(scene);
	PontEurope.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${PontEuropeOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = PontEuropeOptions.title + ". " + PontEuropeOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let PortSaintLopezOptions = {
		width: 2.5,
		height: 2.5,
		position: new BABYLON.Vector3(28, 2.2, 0.1),
		texturePath: "./assets/Paintings/PortSaintLopez.jpg",
		title: "Port de Saint-Tropez | Paul Signac (1901).",
		description: "Ce tableau pointilliste représente le port de Saint-Tropez, avec des bateaux colorés et l'activité du port. La technique de Signac crée une impression vibrante de lumière et de couleur."
	};
	let PortSaintLopez = this.createPainting("paint_PortSaintLopez", PortSaintLopezOptions, scene);
	PortSaintLopez.rotation.y = Math.PI;
	PortSaintLopez.actionManager = new BABYLON.ActionManager(scene);
	PortSaintLopez.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${PortSaintLopezOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = PortSaintLopezOptions.title + ". " + PortSaintLopezOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let RueRivoliOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(29.9, 2.3, 3.3),
		texturePath: "./assets/Paintings/RueRivoli.jpg",
		title: "La rue de Rivoli | Edouard Léon-Cortès.",
		description: "Ce tableau capture l'animation de la rue de Rivoli à Paris, avec ses passants et ses boutiques. L'artiste utilise la lumière et les ombres pour donner vie à la scène urbaine."
	};
	let RueRivoli = this.createPainting("paint_RueRivoli", RueRivoliOptions, scene);
	RueRivoli.rotation.y = -3 * Math.PI / 2
	RueRivoli.actionManager = new BABYLON.ActionManager(scene);
	RueRivoli.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${RueRivoliOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = RueRivoliOptions.title + ". " + RueRivoliOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let SoireePreCatelanOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(29.9, 2.3, 7.5),
		texturePath: "./assets/Paintings/SoireePreCatelan.jpg",
		title: "Une soirée au Pré Catelan | Henri Gervex.",
		description: "Cette peinture illustre une scène de fête élégante dans un jardin. Gervex met en scène les invités dans leurs tenues de soirée, soulignant l'atmosphère de la Belle Époque."
	};
	let SoireePreCatelan = this.createPainting("paint_SoireePreCatelan", SoireePreCatelanOptions, scene);
	SoireePreCatelan.rotation.y = -3 * Math.PI / 2
	SoireePreCatelan.actionManager = new BABYLON.ActionManager(scene);
	SoireePreCatelan.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${SoireePreCatelanOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = SoireePreCatelanOptions.title + ". " + SoireePreCatelanOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let Danse2Options = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(29.9, 2.3, 11.5),
		texturePath: "./assets/Paintings/Danse2.jpg",
		title: "La Danse | Henri Matisse (1910). ",
		description: "Ce tableau célèbre présente des figures nues dans une danse circulaire. La simplicité des formes et l'utilisation audacieuse de la couleur font de cette œuvre un exemple emblématique du style de Matisse."
	};
	let Danse2 = this.createPainting("paint_Danse2", Danse2Options, scene);
	Danse2.rotation.y = -3 * Math.PI / 2
	Danse2.actionManager = new BABYLON.ActionManager(scene);
	Danse2.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${Danse2Options.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = Danse2Options.title + ". " + Danse2Options.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let BainAuSoirOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(20.1, 2.3, 11.5),
		texturePath: "./assets/Paintings/BainAuSoir.jpg",
		title: "Le Bain au soir d'été | Félix Vallotton (1892).",
		description: "Vallotton capture une scène intime de femmes se baignant. La composition, avec ses contrastes de lumière et d'ombre, crée une atmosphère tranquille et contemplative."
	};
	let BainAuSoir = this.createPainting("paint_BainAuSoir", BainAuSoirOptions, scene);
	BainAuSoir.rotation.y = 3 * Math.PI / 2
	BainAuSoir.actionManager = new BABYLON.ActionManager(scene);
	BainAuSoir.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${BainAuSoirOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = BainAuSoirOptions.title + ". " + BainAuSoirOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let ChampsEliseesOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(20.1, 2.3, 3.3),
		texturePath: "./assets/Paintings/ChampsElisees.jpg",
		title: "Sur les Champs-Elysées | Jean Béraud (1900)",
		description: "Une représentation vivante des Champs-Elysées, avec des passants élégants et des véhicules de l'époque, capturant l'effervescence de Paris au tournant du siècle."
	};
	let ChampsElisees = this.createPainting("paint_ChampsElisees", ChampsEliseesOptions, scene);
	ChampsElisees.rotation.y = 3 * Math.PI / 2
	ChampsElisees.actionManager = new BABYLON.ActionManager(scene);
	ChampsElisees.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${ChampsEliseesOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = ChampsEliseesOptions.title + ". " + ChampsEliseesOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let CanotiersOptions = {
		width: 2,
		height: 3,
		position: new BABYLON.Vector3(21.7, 2.4, 14.9),

		texturePath: "./assets/Paintings/Canotiers.jpg",
		title: "Les Canotiers à Argenteuil | Gustave Caillebotte (1877) ",
		description: "Un groupe de canotiers se détendant au bord de la Seine, dépeint avec réalisme et une attention particulière à la lumière et aux détails."
	};
	let Canotiers = this.createPainting("paint_Canotiers", CanotiersOptions, scene);
	Canotiers.actionManager = new BABYLON.ActionManager(scene);
	Canotiers.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${CanotiersOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = CanotiersOptions.title + ". " + CanotiersOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let DameDeParisOptions = {
		width: 2,
		height: 3,
		position: new BABYLON.Vector3(28.3, 2.4, 14.9),

		texturePath: "./assets/Paintings/DameDeParis.jpg",
		title: "Notre-Dame de Paris | Maximilien Luce (1900).",
		description: "Cette peinture présente une vue de la cathédrale Notre-Dame, avec une attention particulière portée à la lumière et à la structure du bâtiment, typique du style de Luce."
	};
	let DameDeParis = this.createPainting("paint_DameDeParis", DameDeParisOptions, scene);

	DameDeParis.actionManager = new BABYLON.ActionManager(scene);
	DameDeParis.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${DameDeParisOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = DameDeParisOptions.title + ". " + DameDeParisOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);

	/* 
		---------------------
		PAINTINGS - MEZZANINE
		---------------------
	*/
	let PontJaponaisOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(0.1, 7.2, 5),
		texturePath: "./assets/Paintings/PontJaponais.jpg",
		title: "Le Pont japonais | Claude Monet (1899)",
		description: "Le célèbre pont dans le jardin de Monet à Giverny, entouré de verdure luxuriante."
	};
	let PontJaponais = this.createPainting("paint_PontJaponais", PontJaponaisOptions, scene);
	PontJaponais.rotation.y = 3 * Math.PI / 2;
	PontJaponais.actionManager = new BABYLON.ActionManager(scene);
	PontJaponais.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${PontJaponaisOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = PontJaponaisOptions.title + ". " + PontJaponaisOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let PatisserieGloppeOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(15, 7.2, 0.1),
		texturePath: "./assets/Paintings/PatisserieGloppe.jpg",
		title: "La Pâtisserie Gloppe | Jean Béraud (1889).",
		description: "Ce tableau illustre l'intérieur animé d'une pâtisserie parisienne de luxe. Béraud dépeint les clients bourgeois et les détails opulents de l'établissement avec une grande précision."
	};
	let PatisserieGloppe = this.createPainting("paint_PatisserieGloppe", PatisserieGloppeOptions, scene);
	PatisserieGloppe.rotation.y = Math.PI;
	PatisserieGloppe.actionManager = new BABYLON.ActionManager(scene);
	PatisserieGloppe.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${PatisserieGloppeOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = PatisserieGloppeOptions.title + ". " + PatisserieGloppeOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);
	let SortieLyceeOptions = {
		width: 3,
		height: 2,
		position: new BABYLON.Vector3(29.9, 7.2, 5),

		texturePath: "./assets/Paintings/SortieLycee.jpg",
		title: "La Sortie du lycée Condorcet | Jean Béraud (1903).",
		description: "Béraud dépeint ici des étudiants sortant d'un lycée parisien, capturant l'essence de la vie quotidienne urbaine avec un réalisme détaillé."
	};
	let SortieLycee = this.createPainting("paint_SortieLycee", SortieLyceeOptions, scene);
	SortieLycee.rotation.y = -3 * Math.PI / 2;
	SortieLycee.actionManager = new BABYLON.ActionManager(scene);
	SortieLycee.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			() => {
				// Show overlay with title and description
				let overlay = document.getElementById('painting-overlay');
				if (!overlay) {
					overlay = document.createElement('div');
					overlay.id = 'painting-overlay';
					overlay.style.position = 'fixed';
					overlay.style.top = '30px';
					overlay.style.left = '50%';
					overlay.style.transform = 'translateX(-50%)';
					overlay.style.background = 'rgba(0,0,0,0.8)';
					overlay.style.color = 'white';
					overlay.style.padding = '18px 32px';
					overlay.style.borderRadius = '12px';
					overlay.style.fontSize = '1.2em';
					overlay.style.zIndex = 10000;
					overlay.style.textAlign = 'center';
					document.body.appendChild(overlay);
				}
				overlay.innerHTML = `<strong>${SortieLyceeOptions.title}</strong>`;
				overlay.style.display = 'block';
				// Hide after 5 seconds
				clearTimeout(window._paintingOverlayTimeout);
				window._paintingOverlayTimeout = setTimeout(() => {
					overlay.style.display = 'none';
				}, 5000);

				// Text-to-speech
				const utterance = new SpeechSynthesisUtterance();
				utterance.text = SortieLyceeOptions.title + ". " + SortieLyceeOptions.description;
				utterance.lang = 'fr-FR';
				window.speechSynthesis.cancel();
				window.speechSynthesis.speak(utterance);
			}
		)
	);

	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ NPC SPAWNING SETUP   			  		  ║
															 ╚════════════════════════════════════════════╝
	*/
	// Add entrance area paintings to NPC manager
	const entrancePaintings = [
		// OUTER ENTRANCE: Front wall paintings (z≈29.9) - these are what visitors see first
		NuitEtoilee,        // At position (28, 3, 29.9) - "La Nuit étoilée | Vincent van Gogh"
		MoulinGalette,      // At position (24, 3, 29.9) - "Le Bal du Moulin de la Galette | Renoir"
		BarFoliesBergère,   // At position (20, 3, 29.9) - "Un bar aux Folies-Bergère | Manet"
		JoueursCartes,      // At position (10, 3, 29.9) - "Les Joueurs de cartes | Cézanne"
		Absinthe,           // At position (6, 3, 29.9) - "L'Absinthe | Degas"
		BoulevardMontmartre // At position (2, 3, 29.9) - "Le Boulevard Montmartre | Pissarro"
		
		// Removed inner wall paintings (LesCoquelicots, CafeDeNuit at z=15.2) as these are near automatic doors
	];

	// Register paintings with NPC manager
	this.npcManager.addMultiplePaintings(entrancePaintings);
	
	console.log("Configured NPC system for OUTER entrance with", entrancePaintings.length, "paintings:");
	entrancePaintings.forEach(painting => {
		console.log(`- "${painting.title}" at position (${painting.position.x}, ${painting.position.y}, ${painting.position.z})`);
	});

	// Spawn NPCs after a short delay to ensure everything is loaded
	setTimeout(() => {
		console.log("Spawning NPCs in the outer entrance area...");
		this.npcManager.spawnMultipleNPCs(1); // Spawn 1 NPC as requested

		// Optional: Show spawn areas for debugging (comment out in production)
		// this.npcManager.showSpawnAreas();
	}, 1000);

	// Register NPC manager update in render loop
	scene.registerBeforeRender(() => {
		if (this.npcManager) {
			this.npcManager.update();
		}
	});

	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ LIERRE		 		               		  ║
															 ╚════════════════════════════════════════════╝
	*/
	// const lierre1 = BABYLON.MeshBuilder.CreatePlane("lierre1", { width: 5, height: 2, sideOrientation: BABYLON.Mesh.DOUBLESIDE }, scene);
	// lierre1.position.y = 4.3;
	// lierre1.position.z = 15.06;
	// lierre1.position.x = 7.5;
	// lierre1.material = weed;
	// lierre1.material.vScale = 1.3;
	// lierre1.material.uScale = 5;

	// const lierre2 = BABYLON.MeshBuilder.CreatePlane("lierre1", { width: 5, height: 2, sideOrientation: BABYLON.Mesh.DOUBLESIDE }, scene);
	// lierre2.position.y = 4.3;
	// lierre2.position.z = 15.06;
	// lierre2.position.x = 12.5;
	// lierre2.material = weed2;
	// lierre2.material.vScale = 1.3;
	// lierre2.material.uScale = 5;

	// const lierre3 = BABYLON.MeshBuilder.CreatePlane("lierre1", { width: 5, height: 2, sideOrientation: BABYLON.Mesh.DOUBLESIDE }, scene);
	// lierre3.position.y = 4.3;
	// lierre3.position.z = 15.06;
	// lierre3.position.x = 17.5;
	// lierre3.material = weed;
	// lierre3.material.vScale = 1.3;
	// lierre3.material.uScale = 5;

	// const lierre4 = BABYLON.MeshBuilder.CreatePlane("lierre1", { width: 5, height: 2, sideOrientation: BABYLON.Mesh.DOUBLESIDE }, scene);
	// lierre4.position.y = 4.3;
	// lierre4.position.z = 15.06;
	// lierre4.position.x = 22.5;
	// lierre4.material = weed2;
	// lierre4.material.vScale = 1.3;
	// lierre4.material.uScale = 5;

	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ MEZZANINE	 		               		  ║
															 ╚════════════════════════════════════════════╝
	*/
	const mezzanine = this.creerCloison("mezzanine", 15, 30, { materiau: materiau4 }, scene)
	mezzanine.rotation.x = Math.PI * 3 / 2;
	mezzanine.position.y = 5;
	mezzanine.position.x = 15;
	mezzanine.position.z = 15;

	// const mezzanine2 = this.creerCloison("mezzanine2", 10, 20, { materiau: flowers }, scene)
	// mezzanine2.rotation.x = Math.PI * 3 / 2;
	// mezzanine2.position.x = 15;
	// mezzanine2.position.y = 5.1;
	// mezzanine2.position.z = 15;
	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ REMBARDE		 		               		  ║
															 ╚════════════════════════════════════════════╝
	*/
	//	 Left
	const rambarde1 = this.creerRambarde("ramb1", 9, { materiau: fenceMaterial }, scene);
	rambarde1.rotation.z = Math.PI / 5;

	rambarde1.rotation.y = Math.PI / 2;
	rambarde1.position.y = 3;
	rambarde1.position.z = 19;
	rambarde1.position.x = 5.05;
	rambarde1.checkCollisions = true

	// Mid
	const rambarde2 = this.creerRambarde("ramb1", 20, { materiau: fenceMaterial }, scene);
	rambarde2.position.y = 5.65;
	rambarde2.position.z = 15;
	rambarde2.position.x = 15;
	rambarde2.checkCollisions = true


	//	 Left
	const rambarde3 = this.creerRambarde("ramb1", 9, { materiau: fenceMaterial }, scene);
	rambarde3.rotation.z = Math.PI / 5;

	rambarde3.rotation.y = Math.PI / 2;
	rambarde3.position.y = 3;
	rambarde3.position.z = 19;
	rambarde3.position.x = 24.95;
	rambarde3.checkCollisions = true


	// // Right
	// const rambarde3 = this.creerRambarde("ramb1", 10, { materiau: fenceMaterial }, scene);
	// rambarde3.rotation.y = Math.PI / 2;
	// rambarde3.position.x = 25;
	// rambarde3.position.y = 5.65;
	// rambarde3.position.z = 10;
	// rambarde3.checkCollisions = true
	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ STAIRS		 		               		  ║
															 ╚════════════════════════════════════════════╝
	*/
	// PositionX = StepDepth / 2 => Right next to the left wall (it would become 30-(Depth/2) on the right wall)
	// PositionY = StepHeight / 2 => Right on the floor
	// PositionZ = StepWidth / 2 => Right under the mezanine
	const stairLeft = this.Stairs(scene, 0.5, 0.75, 5, 10, (5 / 2), 0.5 / 2, 22.1, 90);
	const stairRight = this.Stairs(scene, 0.5, 0.75, 5, 10, 30 - (5 / 2), 0.5 / 2, 22.1, 90);

	// const banisterRight = this.createBanister(scene);
	// banisterRight.position.x = 5.1;
	// banisterRight.position.z = 22.5;

	// const banisterLeft = this.createBanister(scene);
	// banisterLeft.position.x = 30 - 5.1;
	// banisterLeft.position.z = 22.5;
	/* 		 												 ╔════════════════════════════════════════════╗
		━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ FLOOR		 		               		  ║
															 ╚════════════════════════════════════════════╝
	*/
	const sol = this.creerSol("sol", { width: 30, height: 30, materiau: materiau2 }, scene);
	sol.position.z = 15;
	sol.position.x = 15;

	const sol2 = this.creerSol("sol", { materiau: mat_Grass }, scene);
	sol2.position.y = -0.1;
}
/*	===================================================================================================================================		
														 ╔════════════════════════════════════════════╗
	━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ ║ FONCTIONS	 		               		  ║
														 ╚════════════════════════════════════════════╝
	===================================================================================================================================	
*/

Fabrique.prototype.createTeleportationSphere = function (scene, position) {
	// Create the sphere
	const sphere = BABYLON.MeshBuilder.CreateSphere("teleportSphere", { diameter: 0.5 }, scene);
	sphere.position = position;

	// Create a thin support (cylinder)
	const support = BABYLON.MeshBuilder.CreateCylinder("support", { diameter: 0.1, height: 1.7 }, scene);
	support.position = new BABYLON.Vector3(position.x, position.y - 1.1, position.z);

	// Create sphere material
	const sphereMaterial = new BABYLON.StandardMaterial("glassMaterialLedge", scene);
	sphereMaterial.alpha = 0.5; // Set transparency (0.5 for semi-transparent)\
	sphere.material = sphereMaterial;
	support.material = sphereMaterial;

	sphere.actionManager = new BABYLON.ActionManager(scene);
	sphere.actionManager.registerAction(
		new BABYLON.ExecuteCodeAction(
			BABYLON.ActionManager.OnPickTrigger,
			function () {
				scene.activeCamera.position = new BABYLON.Vector3(position.x, position.y, position.z);
			}
		)
	);

	return sphere;
};

Fabrique.prototype.creerFontaine = function (scene) {
	const fountainProfile = [
		new BABYLON.Vector3(0, 0, 0),
		new BABYLON.Vector3(10, 0, 0),
		new BABYLON.Vector3(10, 4, 0),
		new BABYLON.Vector3(8, 4, 0),
		new BABYLON.Vector3(8, 1, 0),
		new BABYLON.Vector3(1, 2, 0),
		new BABYLON.Vector3(1, 15, 0),
		new BABYLON.Vector3(3, 17, 0)
	];

	//Create the fountain
	const fountain = BABYLON.MeshBuilder.CreateLathe("fountain", { shape: fountainProfile, sideOrientation: BABYLON.Mesh.DOUBLESIDE }, scene);
	fountain.position = new BABYLON.Vector3(15, 5.06, 10);

	// Create a particle system
	var particleSystem = new BABYLON.ParticleSystem("particles", 5000, scene);

	// Scale the fountain
	const scale = 0.1;
	fountain.scaling = new BABYLON.Vector3(scale, scale, scale);

	//Texture of each particle
	particleSystem.particleTexture = new BABYLON.Texture("./assets/flare.png", scene);

	// Where the particles come from
	const emitterY = 15 * scale;
	particleSystem.emitter = new BABYLON.Vector3(15, 5.1 + emitterY, 10); // the starting object, the emitter
	particleSystem.minEmitBox = new BABYLON.Vector3(-0.1, 0, 0); // Starting all from
	particleSystem.maxEmitBox = new BABYLON.Vector3(0.1, 0, 0); // To...

	// Colors of all particles
	particleSystem.color1 = new BABYLON.Color4(0.7, 0.8, 1.0, 1.0);
	particleSystem.color2 = new BABYLON.Color4(0.2, 0.5, 1.0, 1.0);
	particleSystem.colorDead = new BABYLON.Color4(0, 0, 0.2, 0.0);

	// Size of each particle (random between...
	const particleSizeScale = 0.1
	particleSystem.minSize = 0.5 * particleSizeScale;
	particleSystem.maxSize = 0.8 * particleSizeScale;

	// particleSystem.scaling = new BABYLON.Vector3(0.05, 0.05, 0.05);

	// Life time of each particle (random between...
	particleSystem.minLifeTime = 1;
	particleSystem.maxLifeTime = 1.75;

	// Emission rate
	particleSystem.emitRate = 1500;

	// Blend mode : BLENDMODE_ONEONE, or BLENDMODE_STANDARD
	particleSystem.blendMode = BABYLON.ParticleSystem.BLENDMODE_ONEONE;

	// Set the gravity of all particles
	particleSystem.gravity = new BABYLON.Vector3(0, -4.905, 0);

	// Direction of each particle after it has been emitted
	particleSystem.direction1 = new BABYLON.Vector3(-1, 4, 1);
	particleSystem.direction2 = new BABYLON.Vector3(1, 4, -1);

	// Angular speed, in radians
	particleSystem.minAngularSpeed = 0;
	particleSystem.maxAngularSpeed = Math.PI;

	// Speed
	particleSystem.minEmitPower = 0.5;
	particleSystem.maxEmitPower = 1;
	particleSystem.updateSpeed = 0.025;

	// Start the particle system
	particleSystem.start();

	fountain.checkCollisions = true
	return scene;
}

Fabrique.prototype.creerPorte = function (nom, options, scene) {
	// Get options with default values
	const width = options.width || 2;
	const height = options.height || 3;
	const depth = options.depth || 0.09;
	const position = options.position || new BABYLON.Vector3(0, 0, 0);
	const texturePath = options.texturePath; // Path to the texture

	// Create a material for the door
	const doorMaterial = new BABYLON.StandardMaterial("doorMaterial" + nom, scene);
	if (texturePath) {
		doorMaterial.diffuseTexture = new BABYLON.Texture(texturePath, scene);
	}

	// Create the door mesh
	let porte = BABYLON.MeshBuilder.CreateBox(nom, { width: width, height: height, depth: depth }, scene);
	porte.material = doorMaterial;
	porte.position = position;

	// Optional: Check collisions if required
	porte.checkCollisions = true;

	return porte;
}

Fabrique.prototype.creerPorteMain = function (nom, options, scene) {
	// Get options with default values
	const width = options.width || 2;
	const height = options.height || 2.75;
	const depth = options.depth || 0.09;
	const position = options.position || new BABYLON.Vector3(0, 0, 0);
	const texturePathRight = options.texturePathRight; // Path to the texture
	const texturePathLeft = options.texturePathLeft; // Path to the texture

	// Create a material for the right door
	const doorMaterialRight = new BABYLON.StandardMaterial("doorMaterial" + nom, scene);
	if (texturePathRight) {
		doorMaterialRight.diffuseTexture = new BABYLON.Texture(texturePathRight, scene);
	}
	// Create a material for the left door
	const doorMaterialLeft = new BABYLON.StandardMaterial("doorMaterial" + nom, scene);
	if (texturePathLeft) {
		doorMaterialLeft.diffuseTexture = new BABYLON.Texture(texturePathLeft, scene);
	}

	// Create the door mesh
	let porteGauche = BABYLON.MeshBuilder.CreateBox(nom + "Gauche", { width: width / 2, height: height, depth: depth }, scene);
	porteGauche.material = doorMaterialLeft;
	porteGauche.position = new BABYLON.Vector3(position.x - width / 4, position.y, position.z);

	let porteDroite = BABYLON.MeshBuilder.CreateBox(nom + "Droite", { width: width / 2, height: height, depth: depth }, scene);
	porteDroite.material = doorMaterialRight;
	porteDroite.position = new BABYLON.Vector3(position.x + width / 4, position.y, position.z);

	// Optional: Check collisions if required
	porteDroite.checkCollisions = true;
	porteGauche.checkCollisions = true;

	return { porteGauche, porteDroite };
}

Fabrique.prototype.addDoorHandle = function (door, handleOptions, scene) {
	const handleWidth = handleOptions.width || 0.1;
	const handleHeight = handleOptions.height || 0.4;
	const handleDepth = handleOptions.depth || 0.1;
	const handlePosition = handleOptions.position || { x: 0, y: 0, z: 0 };
	const handleMaterial = handleOptions.material || new BABYLON.StandardMaterial("handleMaterial", scene);

	// Create the handle mesh
	let handle = BABYLON.MeshBuilder.CreateBox("handle", { width: handleWidth, height: handleHeight, depth: handleDepth }, scene);
	handle.material = handleMaterial;
	handle.parent = door; // Attach the handle to the door
	handle.position.x = handlePosition.x;
	handle.position.y = handlePosition.y;
	handle.position.z = handlePosition.z;

	return handle;
}

Fabrique.prototype.addLogo = function (scene, position, size, path, isBillboard) {
	const logoMaterial = new BABYLON.StandardMaterial("logoMaterial", scene);
	const logoTexture = new BABYLON.Texture(path, scene);
	logoTexture.hasAlpha = true; // Use this if your logo texture has transparency
	logoTexture.uScale = -1; // This flips the texture horizontally
	logoMaterial.diffuseTexture = logoTexture;
	logoMaterial.specularColor = new BABYLON.Color3(0, 0, 0); // Prevents the logo from being shiny
	logoMaterial.emissiveColor = new BABYLON.Color3(1, 1, 1); // Ensures the logo is unaffected by lighting

	const logoPlane = BABYLON.MeshBuilder.CreatePlane("logoPlane", { width: size.width, height: size.height }, scene);
	logoPlane.material = logoMaterial;
	logoPlane.position = position;

	if (isBillboard) {
		// Make the logo like a billboard facing the camera
		logoPlane.billboardMode = BABYLON.Mesh.BILLBOARDMODE_ALL;
	}

	return logoPlane;
}

Fabrique.prototype.createPainting = function (nom, options, scene) {
	// Extract options
	let width = options.width || 1.0;
	let height = options.height || 1.0;
	let position = options.position || new BABYLON.Vector3(0, 0, 0);
	let texturePath = options.texturePath || "";
	let title = options.title || "";
	let description = options.description || "Pas de description.";

	// Create a painting mesh
	let painting = BABYLON.MeshBuilder.CreatePlane(nom, { width: width, height: height }, scene);
	painting.isHighlightable = true;
	painting.position = position;

	// Apply a texture to the painting
	let paintingMaterial = new BABYLON.StandardMaterial("paintingMat" + nom, scene);
	paintingMaterial.diffuseTexture = new BABYLON.Texture(texturePath, scene);
	painting.material = paintingMaterial;
	paintingMaterial.specularColor = new BABYLON.Color3(0, 0, 0); // Prevents the painting from being shiny
	paintingMaterial.emissiveColor = new BABYLON.Color3(1, 1, 1); // Ensures the painting is unaffected by lighting

	// Store title and description in the mesh for easy access
	painting.title = title;
	painting.description = description;

	// Interactive Click Event
	painting.actionManager = new BABYLON.ActionManager(scene);
	painting.actionManager.registerAction(new BABYLON.ExecuteCodeAction(BABYLON.ActionManager.OnPickTrigger, function (evt) {
		displayDescription(painting.title, painting.description);
	}));

	painting.isPickable = true;

	return painting;
};

function displayDescription(title, description) {
	var titleDiv = document.getElementById("paintingTitle");
	var descriptionDiv = document.getElementById("paintingDescription");

	titleDiv.innerHTML = title;
	titleDiv.style.display = "block";

	// descriptionDiv.style.display = "block";
	// descriptionDiv.innerHTML = description;

	// Hide the text after a few seconds
	setTimeout(function () {
		// descriptionDiv.style.display = "none";
		titleDiv.style.display = "none";
	}, 6000);
}

Fabrique.prototype.Stairs = function (scene, height, width, depth, nbSteps, PositionX, PositionY, PositionZ, rotationAngle = 90) {
	// Create stairs
	var stepHeight = height;
	var stepWidth = width;
	var stepDepth = depth;
	var numberOfSteps = nbSteps;
	var stairs = [];

	// Baluster settings
	var balusterHeight = 2;
	var balusterDiameter = 0.1;
	var balusterOffsetX = stepWidth / 2;
	var balusterOffsetZ = stepDepth / 2;

	var myMaterial = new BABYLON.StandardMaterial("steps", scene);
	myMaterial.diffuseColor = new BABYLON.Color3((0.5, 0.5, 0.7));
	myMaterial.specularColor = new BABYLON.Color3((0.5, 0.5, 0.7));
	myMaterial.emissiveColor = new BABYLON.Color3((0.5, 0.5, 0.5));
	myMaterial.ambientColor = new BABYLON.Color3((0.5, 0.5, 0.5));

	// Create a parent for all the steps
	var stairsParent = new BABYLON.TransformNode("stairsParent", scene);

	for (var i = 0; i < numberOfSteps; i++) {
		var step = BABYLON.MeshBuilder.CreateBox("step" + i, { height: stepHeight / 2, width: stepWidth, depth: stepDepth }, scene);
		step.position.y = i * stepHeight;
		step.position.x = i * stepWidth;

		stairs.push(step);
		step.checkCollisions = true;

		step.material = myMaterial;

		// Set the parent of the step
		step.parent = stairsParent;
	}

	// Change the Position of the stairs
	stairsParent.position.x = PositionX;
	stairsParent.position.y = PositionY;
	stairsParent.position.z = PositionZ;

	// Rotate the stairs
	var rotationAngleInDegrees = rotationAngle;
	var rotationAxis = BABYLON.Axis.Y;
	var rotationAngleInRadians = BABYLON.Tools.ToRadians(rotationAngleInDegrees);
	stairsParent.rotate(rotationAxis, rotationAngleInRadians, BABYLON.Space.LOCAL);

	// Create a plane that covers the stairs
	const plane = BABYLON.MeshBuilder.CreatePlane("plane", { height: 9, width: 5 });
	plane.checkCollisions = true;
	plane.visibility = 0;

	// Calculate the stair angle
	var stairAngleRadians = Math.atan(stepHeight / (stepWidth / 2));

	// Rotate the plane to align with the stairs
	plane.rotation.x = stairAngleRadians / 1.58 + Math.PI / 2;

	// Position the plane to cover the stairs
	plane.position.x = PositionX;
	plane.position.y = PositionY + (stepHeight * (numberOfSteps - 0.5)) / 2;
	plane.position.z = PositionZ - 3;
}

Fabrique.prototype.createBanister = function (scene) {
	var pillar = BABYLON.MeshBuilder.CreateCylinder("pillar", { height: 1.4, diameter: 0.15 }, scene);
	pillar.position.y = 1.4 / 2;
	var banister = BABYLON.MeshBuilder.CreateCylinder("pillar", { height: 9.9, diameter: 0.15 }, scene);
	banister.position.z = -3.3;
	banister.position.y = 3.45;
	banister.rotation.x = -45;


	const groupe = new BABYLON.TransformNode("banister", scene);

	banister.parent = groupe;
	pillar.parent = groupe;

	banister.checkCollisions = true;
	pillar.checkCollisions = true;

	return groupe;
}

Fabrique.prototype.creerCamera = function (name, data, scene) {

	const velocity = data.velocity || 1.5;
	const inertia = data.inertia || 0;
	const fov = data.fov || 0.8;
	const gravity = data.gravity || true;

	var isflying = false;
	var shiftClicked = false;

	const canvas = scene.getEngine().getRenderingCanvas();

	// Creating the camera and attaching it to the canvas
	const camera = new BABYLON.UniversalCamera("camera", new BABYLON.Vector3(15, 1.7, 27), scene);
	camera.attachControl(canvas, true);
	// Setting the camera target to the center of the scene
	camera.setTarget(BABYLON.Vector3.Zero());
	// Rotating the camera to look at the center of the museum
	camera.rotation.y += BABYLON.Tools.ToRadians(-27);

	camera.applyGravity = gravity;
	camera.checkCollisions = true;

	camera.minZ = 0.1;
	camera.maxZ = 10000;

	camera.speed = velocity;
	camera.fov = fov;
	camera.inertia = inertia;
	camera.angularSensibility = 300;


	// Camera Movement Keys
	// ====================
	// 1. Walking / Running (depending on the velocity)
	camera.keysUp = [87, 90, 38]; // W, Z, Arrow up key
	camera.keysDown = [83, 40]; // S
	camera.keysLeft = [65, 81, 37]; // A, Q
	camera.keysRight = [68, 39]; // D

	// 3. Toggle camera gravity when c is pressed
	document.addEventListener("keydown", function (event) {
		if (event.keyCode == 67) {
			isflying = !isflying;
			camera.applyGravity = !camera.applyGravity;

			// if isflying is true, increase the camera's velocity + disable collisions
			if (isflying) {
				camera.checkCollisions = false;
				camera.speed = 4;
			}
			else {
				camera.checkCollisions = true;
				camera.speed = velocity;
			}
		}

		// if shift is pressed, increase the camera's velocity to make it feel like you are running
		if (event.keyCode == 16 && !shiftClicked) {
			shiftClicked = true;
			camera.speed += 1.2;
		}
	});

	document.addEventListener("keyup", function (event) {
		// if shift is released, decrease the camera's velocity to make it feel like you are walking
		if (event.keyCode == 16 && shiftClicked) {
			shiftClicked = false;
			camera.speed -= 1.2;
		}
	});

	return camera;
}

Fabrique.prototype.creerSol = function (nom, options, scn) {
	options = options || {};
	const width = options.width || 220.0;
	const height = options.height || 220.0;
	let materiau = options.materiau || null;

	const sol = BABYLON.Mesh.CreateGround(name, width, height, 2.0, scn);

	if (materiau) {
		sol.material = materiau;
	} else {
		materiau = new BABYLON.StandardMaterial("materiau-defaut-" + name, scn);
		materiau.diffuseColor = new BABYLON.Color3(1.0, 0.0, 0.0);
		sol.material = materiau;
	}

	sol.checkCollisions = true;

	return sol;
}

Fabrique.prototype.creerCiel = function (nom, options, scene) {
	const skyMaterial = new BABYLON.StandardMaterial("mat_skybox", scene);
	skyMaterial.backFaceCulling = false;
	skyMaterial.reflectionTexture = new BABYLON.CubeTexture("./assets/skybox/skybox", scene);
	skyMaterial.reflectionTexture.coordinatesMode = BABYLON.Texture.SKYBOX_MODE;
	skyMaterial.diffuseColor = new BABYLON.Color3(0, 0, 0);
	skyMaterial.specularColor = new BABYLON.Color3(0, 0, 0);

	const skyBox = BABYLON.Mesh.CreateBox("skybox", 100, scene);
	skyBox.material = skyMaterial;

	return skyBox;
}

Fabrique.prototype.creerMateriauStandard = function (nom, options, scn) {
	let couleur = options.couleur || null;
	let texture = options.texture || null;
	let uScale = options.uScale || 1.0;
	let vScale = options.vScale || 1.0;

	let materiau = new BABYLON.StandardMaterial(nom, scn);
	if (couleur != null) materiau.diffuseColor = couleur;
	if (texture != null) {
		materiau.diffuseTexture = new BABYLON.Texture(texture, scn);
		materiau.diffuseTexture.uScale = uScale;
		materiau.diffuseTexture.vScale = vScale;
	}
	materiau.specularColor = BABYLON.Color3.Black();
	return materiau;
}

Fabrique.prototype.creerSphere = function (nom, opts, scn) {

	let options = opts || {};
	let diametre = opts.diametre || 1.0;
	let materiau = opts.materiau || null;

	if (materiau == null) {
		materiau = new BABYLON.StandardMaterial("blanc", scn);
		materiau.diffuseColor = new BABYLON.Color3(1.0, 1.0, 1.0);
	}

	let sph = BABYLON.Mesh.CreateSphere(nom, 16, diametre, scn);
	sph.material = materiau

	return sph;
}

Fabrique.prototype.creerPoster = function (nom, opts, scn) {

	let options = opts || {};
	let hauteur = options["hauteur"] || 1.0;
	let largeur = options["largeur"] || 1.0;
	let textureName = options["tableau"] || "";

	var group = new BABYLON.TransformNode("group-" + nom)
	var tableau1 = BABYLON.MeshBuilder.CreatePlane("tableau-" + nom, { width: largeur, height: hauteur }, scn);
	var verso = BABYLON.MeshBuilder.CreatePlane("verso-" + nom, { width: largeur, height: hauteur }, scn);
	tableau1.parent = group;
	tableau1.position.z = -0.01;
	verso.parent = group;
	verso.rotation.y = Math.PI;

	var mat = new BABYLON.StandardMaterial("tex-tableau-" + nom, scn);
	mat.diffuseTexture = new BABYLON.Texture(textureName, scn);
	tableau1.material = mat;

	tableau1.checkCollisions = true;

	return group;

}

Fabrique.prototype.creerCloison = function (nom, h, l, opts, scn) {

	let options = opts || {};
	let hauteur = options.hauteur || h;
	let largeur = options.largeur || l;
	let epaisseur = options.epaisseur || 0.1;

	let materiau = options.materiau || new BABYLON.StandardMaterial("materiau-pos" + nom, scn);

	let groupe = new BABYLON.TransformNode("groupe-" + nom);

	let cloison = BABYLON.MeshBuilder.CreateBox(nom, { width: largeur, height: hauteur, depth: epaisseur }, scn);
	cloison.material = materiau;
	cloison.parent = groupe;
	cloison.position.y = hauteur / 2.0;

	cloison.checkCollisions = true;

	return groupe;
}

Fabrique.prototype.creerCloisonDoubleFace = function (nom, h, l, opts, scn) {

	let options = opts || {};
	let hauteur = options.hauteur || h;
	let largeur = options.largeur || l;
	let epaisseur = options.epaisseur || 0.1;
	let xPos = options.WallPosX || 0;
	let yPos = options.WallPosY || 0;
	let zPos = options.WallPosZ || 0;
	let xRot = options.WallRotX || 0;
	let yRot = options.WallRotY || 0;
	let zRot = options.WallRotZ || 0;

	let materiau1 = options.materiau1 || new BABYLON.StandardMaterial("materiau-pos" + nom, scn);
	let materiau2 = options.materiau2 || new BABYLON.StandardMaterial("materiau-pos" + nom, scn);

	let groupe = new BABYLON.TransformNode("groupe-" + nom);

	let cloison1 = BABYLON.MeshBuilder.CreateBox(nom, { width: largeur, height: hauteur, depth: epaisseur / 2 }, scn);
	let cloison2 = BABYLON.MeshBuilder.CreateBox(nom, { width: largeur, height: hauteur, depth: epaisseur / 2 }, scn);

	// No rotations
	if (xPos != null) {
		cloison1.position.x = xPos;
		cloison2.position.x = xPos;
	}
	if (yPos != null) {
		cloison1.position.y = yPos;
		cloison2.position.y = yPos + 1;
	}
	if (zPos != null) {
		cloison1.position.z = zPos + epaisseur / 4;
		cloison2.position.z = zPos - epaisseur / 4;
	}

	// if (xRot != null) {
	// 	cloison1.rotation.x = xRot;
	// 	cloison2.rotation.x = xRot;
	// 	cloison1.position.y = yPos + epaisseur / 4;
	// 	cloison2.position.y = yPos - epaisseur / 4;
	// }
	// if (yRot != null) {
	// 	cloison1.rotation.y = yRot;
	// 	cloison2.rotation.y = yRot;
	// 	cloison1.position.x = xPos + epaisseur / 4;
	// 	cloison2.position.x = xPos - epaisseur / 4;
	// }
	// if (zRot != null) {
	// 	cloison1.rotation.z = zRot;
	// 	cloison2.rotation.z = zRot;
	// }

	cloison1.material = materiau1;
	cloison2.material = materiau2;

	cloison1.parent = groupe;
	cloison2.parent = groupe;

	cloison1.position.y = hauteur / 2.0;
	cloison2.position.y = hauteur / 2.0;

	cloison1.checkCollisions = true;
	cloison2.checkCollisions = true;

	return groupe;
}

Fabrique.prototype.creerCloisonTrouéeDoubleFace = function (nom, h, l, hTrou, lTrou, xTrou, yTrou, opts, scn) {

	let options = opts || {};
	let hauteur = options.hauteur || h;
	let largeur = options.largeur || l;
	let epaisseur = options.epaisseur || 0.1;
	let xPos = options.WallPosX || 0;
	let yPos = options.WallPosY || 0;
	let zPos = options.WallPosZ || 0;
	let xRot = options.WallRotX || 0;
	let yRot = options.WallRotY || 0;
	let zRot = options.WallRotZ || 0;

	let materiau1 = options.materiau1 || new BABYLON.StandardMaterial("materiau-pos" + nom, scn);
	let materiau2 = options.materiau2 || new BABYLON.StandardMaterial("materiau-pos" + nom, scn);

	let groupe = new BABYLON.TransformNode("groupe-" + nom);

	let cloison1 = BABYLON.MeshBuilder.CreateBox(nom, { width: largeur, height: hauteur, depth: epaisseur / 2 }, scn);
	let cloison2 = BABYLON.MeshBuilder.CreateBox(nom, { width: largeur, height: hauteur, depth: epaisseur / 2 }, scn);

	let trou1 = BABYLON.MeshBuilder.CreateBox("trou1", { width: lTrou, height: hTrou, depth: epaisseur / 2 }, scn);
	let trou2 = BABYLON.MeshBuilder.CreateBox("trou2", { width: lTrou, height: hTrou, depth: epaisseur / 2 }, scn);

	trou1.position.x = xTrou;
	trou2.position.x = xTrou;
	trou1.position.y = yTrou;
	trou2.position.y = yTrou;

	let cloisonTrouee1 = this.creuser(cloison1, trou1);
	let cloisonTrouee2 = this.creuser(cloison2, trou2);

	// Modify the xPos / yPos / zPos of both small walls to match the position of the original big wall
	// but first check if xPos, yPos, zPos are not null
	// also check the rotation of the wall
	if (xPos != null) {
		cloisonTrouee1.position.x = xPos;
		cloisonTrouee2.position.x = xPos;
	}
	if (yPos != null) {
		cloisonTrouee1.position.y = yPos;
		cloisonTrouee2.position.y = yPos;
	}
	if (zPos != null) {
		cloisonTrouee1.position.z = zPos;
		cloisonTrouee2.position.z = zPos;
	}

	if (xRot === 0 && yRot === 0 && zRot === 0) {
		cloisonTrouee1.position.z = zPos + epaisseur / 4;
		cloisonTrouee2.position.z = zPos - epaisseur / 4;
	}

	if (xRot != null || yRot != null || zRot != null) {
		if (xRot != null) {
			cloisonTrouee1.rotation.x = xRot;
			cloisonTrouee2.rotation.x = xRot;
			cloisonTrouee1.position.y = yPos + epaisseur / 4;
			cloisonTrouee2.position.y = yPos - epaisseur / 4;
		}
		if (yRot != null) {
			cloisonTrouee1.rotation.y = yRot;
			cloisonTrouee2.rotation.y = yRot;
			cloisonTrouee1.position.x = xPos + epaisseur / 4;
			cloisonTrouee2.position.x = xPos - epaisseur / 4;
		}
		if (zRot != null) {
			cloisonTrouee1.rotation.z = zRot;
			cloisonTrouee2.rotation.z = zRot;
		}
	}

	cloisonTrouee1.material = materiau1;
	cloisonTrouee1.parent = groupe;
	cloisonTrouee1.position.y = hauteur / 2.0;

	cloisonTrouee2.material = materiau2;
	cloisonTrouee2.parent = groupe;
	cloisonTrouee2.position.y = hauteur / 2.0;

	cloisonTrouee1.checkCollisions = true;
	cloisonTrouee2.checkCollisions = true;

	return groupe;
}

Fabrique.prototype.creerCloisonTrouée = function (nom, h, l, hTrou, lTrou, xTrou, yTrou, opts, scn) {

	let options = opts || {};
	let hauteur = options.hauteur || h;
	let largeur = options.largeur || l;
	let epaisseur = options.epaisseur || 0.1;

	let materiau = options.materiau || new BABYLON.StandardMaterial("materiau-pos" + nom, scn);

	let groupe = new BABYLON.TransformNode("groupe-" + nom);

	let cloison = BABYLON.MeshBuilder.CreateBox(nom, { width: largeur, height: hauteur, depth: epaisseur }, scn);
	let trou = BABYLON.MeshBuilder.CreateBox("trou", { width: lTrou, height: hTrou, depth: epaisseur }, scn);
	trou.position.x = xTrou;
	trou.position.y = yTrou;
	let cloisonTrouee = this.creuser(cloison, trou);
	cloisonTrouee.material = materiau;
	cloisonTrouee.parent = groupe;
	cloisonTrouee.position.y = hauteur / 2.0;

	cloisonTrouee.checkCollisions = true;

	return groupe;
}


Fabrique.prototype.creerRambarde = function (nom, l, opts, scn) {

	let options = opts || {};

	let materiau = options.materiau || new BABYLON.StandardMaterial("materiau-pos" + nom, scn);

	let rambarde1 = BABYLON.MeshBuilder.CreatePlane("plane1", { width: l, height: 1.3 }, scn);
	rambarde1.position.z = 0.05;
	rambarde1.material = materiau;
	rambarde1.checkCollisions = true;

	return rambarde1;
}

Fabrique.prototype.creuser = function (mesh0, mesh1) {
	const csg0 = BABYLON.CSG.FromMesh(mesh0);
	const csg1 = BABYLON.CSG.FromMesh(mesh1);
	csg0.subtractInPlace(csg1);
	const csgMesh = csg0.toMesh();
	mesh0.dispose();
	mesh1.dispose();
	return csgMesh;
}

// NPC Management Methods
Fabrique.prototype.spawnAdditionalNPC = function() {
	if (this.npcManager) {
		return this.npcManager.spawnNPC();
	}
	return null;
}

Fabrique.prototype.spawnNPCWithModel = function(modelPath) {
	if (this.npcManager) {
		return this.npcManager.spawnNPCWithSpecificModel(modelPath);
	}
	return null;
}

Fabrique.prototype.setNPCModelPaths = function(modelPathsArray) {
	if (this.npcManager) {
		this.npcManager.setModelPaths(modelPathsArray);
	}
}

Fabrique.prototype.addNPCModelPath = function(modelPath) {
	if (this.npcManager) {
		this.npcManager.addModelPath(modelPath);
	}
}

Fabrique.prototype.removeAllNPCs = function() {
	if (this.npcManager) {
		this.npcManager.removeAllNPCs();
	}
}

Fabrique.prototype.getNPCCount = function() {
	return this.npcManager ? this.npcManager.getNPCCount() : 0;
}

Fabrique.prototype.getNPCStatus = function() {
	return this.npcManager ? this.npcManager.getStatus() : null;
}

Fabrique.prototype.moveRandomNPCToNewPainting = function() {
	if (this.npcManager && this.npcManager.getNPCCount() > 0) {
		const randomIndex = Math.floor(Math.random() * this.npcManager.getNPCCount());
		this.npcManager.moveNPCToRandomPainting(randomIndex);
	}
}

Fabrique.prototype.showNPCSpawnAreas = function() {
	if (this.npcManager) {
		this.npcManager.showSpawnAreas();
	}
}

export { Fabrique }; 
