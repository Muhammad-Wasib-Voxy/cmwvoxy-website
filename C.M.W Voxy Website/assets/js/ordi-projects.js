/* Ordi's project catalogue. To teach Ordi a new project, add one entry to this list.
   id          = the project name in lowercase with dashes (same as its page file name, e.g. "vocal-drive")
   name        = project name
   category    = "Game", "Asset", "App" or "Resource"
   description = what the project is (one sentence)
   status      = "Released", "In Development" or "Coming Soon"
   engine      = "Godot", "Unity", "TurboWarp"... leave "" if unknown (Ordi then skips it)
   url         = the project's page on this site
   intro       = what Ordi says when a visitor looks at this project (keep it short and a bit cheeky)
   tags        = optional keywords that help Ordi find the project when someone searches in his chat */
window.ORDI_PROJECTS = [
  { id: "vocal-drive", name: "Vocal Drive", category: "Game", description: "A 2D racing game you drive with your voice. Make sounds to accelerate.", status: "Released", engine: "", url: "projects/games/vocal-drive.html", intro: "Vocal Drive! Your voice is the gas pedal. Warm up your throat first.", tags: ["racing", "driving", "voice", "browser", "play"] },
  { id: "mom-of-night", name: "Mom of Night", category: "Game", description: "A 3D survival horror based on a Pakistani childhood story. It is on hold for now.", status: "In Development", engine: "Godot", url: "projects/games/mom-of-night.html", intro: "Mom Of Night is still in development and on hold. You can't play it yet, so go to bed on time!", tags: ["horror", "3d", "survival", "stealth"] },
  { id: "1-battery", name: "1% Battery", category: "Game", description: "A tap-the-thief arcade game. Find the real charger before your phone dies.", status: "Released", engine: "", url: "projects/games/1-battery.html", intro: "1% Battery: your phone is dying and a thief has your charger. Tap fast!", tags: ["arcade", "2d", "casual", "mobile", "emoji", "play"] },
  { id: "spacy-fire", name: "Spacy Fire", category: "Game", description: "A space shooter that is comfortable on the hands.", status: "Released", engine: "", url: "projects/games/spacy-fire.html", intro: "Spacy Fire is a space shooter that's easy on your fingers. Pew pew!", tags: ["shooter", "space", "2d", "download"] },
  { id: "topdown-traffic", name: "TopDown Traffic", category: "Game", description: "A top-down traffic racing game, and the first game Wasib ever made.", status: "Released", engine: "TurboWarp", url: "projects/games/topdown-traffic.html", intro: "TopDown Traffic is Wasib's very first game. Be gentle, it has history!", tags: ["racing", "cars", "traffic", "android", "download"] },
  { id: "paper-minecraft", name: "Paper Minecraft", category: "Game", description: "A Minecraft recreation in 2D graphics.", status: "Released", engine: "TurboWarp", url: "projects/games/paper-minecraft.html", intro: "Paper Minecraft is Minecraft but flat. Surprisingly survivable!", tags: ["survival", "2d", "minecraft", "download"] },

  { id: "pixel-3d-workshop-toolkit", name: "Pixel 3D Workshop toolkit", category: "Asset", description: "23 workshop 3D tools for games and animations.", status: "Released", engine: "", url: "projects/assets/pixel-3d-workshop-toolkit.html", intro: "23 workshop tools in 3D, ready for your next scene.", tags: ["3d", "tools", "models"] },
  { id: "campsite-environment", name: "Campsite Environment", category: "Asset", description: "A premade campsite environment world for games and animations.", status: "Released", engine: "", url: "projects/assets/campsite-environment.html", intro: "A ready-made campsite world. Marshmallows not included.", tags: ["3d", "environment", "models"] },
  { id: "30-pixel-backgrounds", name: "30 Pixel Backgrounds", category: "Asset", description: "A set of 30 pixelated backgrounds for 2D games or graphics.", status: "Released", engine: "", url: "projects/assets/30-pixel-backgrounds.html", intro: "Thirty pixel backgrounds. That's a lot of scenery!", tags: ["2d", "pixel", "ui", "backgrounds"] },
  { id: "paper-minecraft-assets", name: "Paper Minecraft Assets", category: "Asset", description: "Assets for creating a 2D Minecraft style game.", status: "Released", engine: "", url: "projects/assets/paper-minecraft-assets.html", intro: "Want to build your own flat Minecraft? Start with these assets.", tags: ["2d", "environment", "sprites", "minecraft"] },

  { id: "voxy-one", name: "Voxy One", category: "App", description: "Pick and export colour palettes for pixel art.", status: "Released", engine: "", url: "projects/apps/voxy-one.html", intro: "Voxy One picks and exports colour palettes for pixel art. Very colourful!", tags: ["tool", "web", "palette", "pixel", "colour"] },

  { id: "website-templates", name: "Website Templates", category: "Resource", description: "Complete website codes.", status: "Released", engine: "", url: "projects/resources/website-templates.html", intro: "Complete website code, ready for you to customise.", tags: ["codes", "pack", "free", "website"] },
  { id: "character-controller", name: "Character Controller", category: "Resource", description: "A simple character for Godot with idle, run and jump.", status: "Released", engine: "Godot", url: "projects/resources/character-controller.html", intro: "A simple Godot character that idles, runs and jumps. Drop it in and go.", tags: ["character", "godot", "sprites", "gameready"] }
];
