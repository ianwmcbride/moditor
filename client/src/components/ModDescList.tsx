import type Mod from "../classes/Mod";

type ModsProp = { mods: Mod[] }

export default function ModDescList({ mods }: ModsProp) {
    return (
        <ul className="mod-desc-list">
            {mods.map(m => (
                <li key={m.getId()}>
                    <a href={m.getLink()}>{m.getName()}</a>
                </li>
            ))}
        </ul>
    )
}