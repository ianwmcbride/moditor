import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'

import './vars.css';
import './index.css';

import Games from './pages/Games.tsx'
import Mods from './pages/Mods.tsx';
import Mod from './classes/Mod.ts';
import Game from './classes/Game.ts';

    const modsSkyrim = [
        new Mod({
            id: 1, nexusId: 72, link: "https://www.nexusmods.com/skyrimspecialedition/mods/72", gameId: 1,
            name: "SkyMods", category: "Graphics", hasFomod: true, loadOrder: 1,
            notes: ["High-resolution textures"], isValid: true, scanned: true,
            compatibility: { modId: 1, isCompatible: true, patch: "1.6.1170" }
        }),
        new Mod({
            id: 2, nexusId: 823, link: "https://www.nexusmods.com/skyrimspecialedition/mods/823", gameId: 1,
            name: "BetterAI", category: "Gameplay", hasFomod: false, loadOrder: 2,
            notes: ["Smarter NPC behavior", "Recommended after combat mods"], isValid: true, scanned: true,
            requires: [], requiredBy: []
        }),
        new Mod({
            id: 3, nexusId: 91, link: "https://www.nexusmods.com/skyrimspecialedition/mods/91", gameId: 1,
            name: "QuestOverhaul", category: "Content", hasFomod: false, loadOrder: 3,
            notes: ["Expanded quest lines", "Adds new NPC dialogue", "Requires the latest game update"], isValid: false, scanned: true,
            compatibility: { modId: 3, isCompatible: false, patch: "Awaiting compatibility patch" }
        }),
        new Mod({
            id: 4, nexusId: 1823, link: "https://www.nexusmods.com/skyrimspecialedition/mods/1823", gameId: 1,
            name: "SoundPack", category: "Audio", hasFomod: true, loadOrder: 4,
            notes: [], isValid: true, scanned: false
        }),
        new Mod({
            id: 5, nexusId: 123, link: "https://www.nexusmods.com/skyrimspecialedition/mods/123", gameId: 1,
            name: "FastTravel", category: "Utility", hasFomod: false, loadOrder: 5,
            notes: ["Improved fast travel options"], isValid: true, scanned: true,
            requires: [], requiredBy: []
        }),
        new Mod({
            id: 6, nexusId: 12367, link: "https://www.nexusmods.com/skyrimspecialedition/mods/12367", gameId: 1,
            name: "CombatTweaks", category: "Gameplay", hasFomod: true, loadOrder: 6,
            notes: ["Balanced combat changes"], isValid: true, scanned: true,
            compatibility: { modId: 6, isCompatible: true }
        }),
        new Mod({
            id: 7, nexusId: 812, link: "https://www.nexusmods.com/skyrimspecialedition/mods/812", gameId: 1,
            name: "WeatherFX", category: "Graphics", hasFomod: false, loadOrder: 7,
            notes: [], isValid: true, scanned: false, requires: []
        }),
        new Mod({
            id: 8, nexusId: 11, link: "https://www.nexusmods.com/skyrimspecialedition/mods/11", gameId: 1,
            name: "InventoryPlus", category: "Utility", hasFomod: true, loadOrder: 8,
            notes: ["Expanded inventory capacity", "Includes controller support"], isValid: false, scanned: true,
            requires: [], compatibility: { modId: 8, isCompatible: false }
        }),
        new Mod({
            id: 9, nexusId: 420, link: "https://www.nexusmods.com/skyrimspecialedition/mods/420", gameId: 1,
            name: "NPCOverhaul", category: "Content", hasFomod: false, loadOrder: 9,
            notes: ["More varied NPC behaviors"], isValid: true, scanned: true,
            requires: [], requiredBy: []
        }),
        new Mod({
            id: 10, nexusId: 6769, link: "https://www.nexusmods.com/skyrimspecialedition/mods/6769", gameId: 1,
            name: "QuestTracker", category: "Utility", hasFomod: true, loadOrder: 10,
            notes: [], isValid: true, scanned: false
        })
    ];

    const modsCP2077 = [
        new Mod({
            id: 1, nexusId: 823, link: "https://www.nexusmods.com/cyberpunk2077/mods/823", gameId: 2,
            name: "NeonAI", category: "Gameplay", hasFomod: false, loadOrder: 1,
            notes: ["Smarter enemy behavior"], isValid: true, scanned: true
        }),
        new Mod({
            id: 2, nexusId: 937, link: "https://www.nexusmods.com/cyberpunk2077/mods/937", gameId: 2,
            name: "CombatRebalanced", category: "Gameplay", hasFomod: true, loadOrder: 2,
            notes: ["Balanced combat changes", "Adjusts weapon scaling"], isValid: false, scanned: true,
            compatibility: { modId: 2, isCompatible: false, patch: "Needs version 2.1" }
        }),
        new Mod({
            id: 3, nexusId: 1027, link: "https://www.nexusmods.com/cyberpunk2077/mods/1027", gameId: 2,
            name: "QuestTracker", category: "Utility", hasFomod: true, loadOrder: 3,
            notes: [], isValid: true, scanned: false
        }),
        new Mod({
            id: 4, nexusId: 2048, link: "https://www.nexusmods.com/cyberpunk2077/mods/2048", gameId: 2,
            name: "NightCityRadio", category: "Audio", hasFomod: false, loadOrder: 4,
            notes: ["Adds custom radio stations"], isValid: true, scanned: true
        })
    ]

    modsSkyrim[1].addRequirement(modsSkyrim[0]);
    modsSkyrim[0].addRequiredBy(modsSkyrim[1]);
    modsSkyrim[5].addRequirement(modsSkyrim[1]);
    modsSkyrim[1].addRequiredBy(modsSkyrim[5]);
    modsSkyrim[7].addRequirement(modsSkyrim[4]);
    modsSkyrim[4].addRequiredBy(modsSkyrim[7]);
    modsSkyrim[9].addRequirement(modsSkyrim[2]);
    modsSkyrim[2].addRequiredBy(modsSkyrim[9]);

    modsCP2077[1].addRequirement(modsCP2077[0]);
    modsCP2077[0].addRequiredBy(modsCP2077[1]);
    modsCP2077[2].addRequirement(modsCP2077[0]);
    modsCP2077[0].addRequiredBy(modsCP2077[2]);

    const games = [
        new Game(
            1, 
            {display: 'Skyrim SE', nexus: 'skyrimspecialedition'},
            '1.6.1170', 
            'skyrim-square.png', 
            modsSkyrim, 
            new Date('2026-08-18')
        ),
        new Game(
            2, 
            {display: 'Cyberpunk 2077', nexus: 'cyberpunk2077'},
            '1.23', 
            'cyberpunk2077-square.jpg', 
            modsCP2077, 
            new Date('2026-08-19')
        )
    ]

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
        <Routes>
            <Route path='/' element={<Games games={games} />} />
            <Route path='/game/:gameId/mods' element={<Mods games={games}/>} />
        </Routes>
    </BrowserRouter>
  </StrictMode>,
)
