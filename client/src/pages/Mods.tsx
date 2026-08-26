import { useParams, redirect } from 'react-router';

import '../index.css';
import '../Mods.css';

import Header from '../components/Header'
import ModListItem from '../components/ModListItem';
import Game from '../classes/Game';
import { useState } from 'react';
import ModDescList from '../components/ModDescList';

type ModsProps = {
    games: Game[];
}

function Mods({ games }: ModsProps) {

    const { gameId } = useParams();

    const game = games.find((g) => g.getId() == Number(gameId));

    if (game === undefined) throw redirect("/");

    const [selectedModId, updateSelectedMod] = useState(0)

    if (game.getMods().length === 0)
    {
        return (
            <>
                <Header />
                <main id="mods">
                    <h2>Looks like you haven't added any mods </h2>
                </main>
            </>
        )
    }

    const selectedMod = game.getMods().find(mod => mod.getId() === selectedModId) ?? game.getMods()[0];

    return (
        <>
            <Header />
            <main id="mods">
                <div id="modlist-panels-container">

                    {/* Panel 1 - Current Game Info */}
                    <div className='panel' id='panel-game'>
                        <div className='panel-header header-game'>
                            <p>Game</p>
                        </div>
                        <div id='game-title'>
                            <h3>{game.getTitle().display}</h3>
                            <p className='panel-subtitle'>{game.getVersion()}</p>
                        </div>
                        <div id='game-info'>
                            <p>Mods: <span>{game.getMods().length}</span></p>
                            <p>Invalid: <span>{game.getInvalidMods().length}</span></p>
                            <p>Untracked: <span>{game.getUnscannedMods().length}</span></p>
                            <p>Last Scan: <span>{game.getLastScan()}</span></p>
                        </div>
                    </div>

                    {/* Panel 2 - Modlist */}
                    <div className='panel' id='panel-modlist'>
                        <div className='panel-header header-modlist'>
                            <p>Modlist</p>
                        </div>
                        <table>
                            <thead>
                                <tr>
                                    <th>Mod</th>
                                    <th>Category</th>
                                    <th>FOMOD?</th>
                                    <th>Order</th>
                                    <th>Notes?</th>
                                </tr>
                            </thead>
                            <tbody>
                                {game.getMods().map(m => (
                                    <ModListItem 
                                        mod={m} 
                                        updateSelectedMod={updateSelectedMod} 
                                        key={m.getId()} 
                                    />
                                ))}
                            </tbody>
                        </table>
                        <div id='mod-table-footer'>
                            <a href='/' id='btn-add-mod'>Add Mod +</a>
                            <button id='btn-scan'>Scan <i className="fa-solid fa-rotate"></i></button>
                        </div>
                    </div>

                    {/* Panel 3 - Selected Mod Info */}
                    <div className='panel' id='panel-moddesc'>
                        <div className='panel-header header-moddesc'>
                            <p>Selected Mod</p>
                        </div>
                        <div id='mod-desc-title'>
                            <h4>{selectedMod.getName()}</h4>
                            <p className='panel-subtitle'>{selectedMod.getCategory()}</p>
                        </div>
                        <div id='mod-desc-link'>
                            <a href={selectedMod.getLink()} target='_blank'>Mod Page</a>
                        </div>
                        <div id='mod-desc-requires'>
                            <p className='mod-desc-list-header'>Requires</p>
                            {
                                selectedMod.getRequires().length > 0 
                                    ? <ModDescList mods={selectedMod.getRequires()} />
                                    : <p>None</p>
                            }
                        </div>
                        <div id='mod-desc-requiredby'>
                            <p className='mod-desc-list-header'>Required By</p>
                            {
                                selectedMod.getRequiredBy().length > 0 
                                    ? <ModDescList mods={selectedMod.getRequiredBy()} />
                                    : <p>None</p>
                            }
                        </div>
                        <div id='mod-desc-notes'>
                            <p>[Notes]</p>
                            {selectedMod.getNotes().map(n => (
                                <p 
                                    className='mod-desc-note' 
                                    key={selectedMod.getNotes().indexOf(n)}
                                >{n}</p>
                            ))}
                        </div>
                        <div></div>
                    </div>
                </div>
            </main>
        </>
    )
}

export default Mods;
