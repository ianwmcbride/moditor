import type Mod from "../classes/Mod";

type ModListItemProps = {
    mod: Mod;
    updateSelectedMod: (modId: number) => void;
};

export default function ModListItem({ mod, updateSelectedMod }: ModListItemProps) {
    return (
        <tr 
            id={"mod-" + mod.getId()} 
            key={mod.getId()} 
            onClick={() => updateSelectedMod(mod.getId())} 
            className={mod.isValid() ? 'mod-list-valid' : 'mod-list-invalid'}
        >
            <td className="mod-list-cell mod-list-name">
                {mod.getName()}
            </td>
             <td className="mod-list-cell mod-list-category">
                {mod.getCategory()}
            </td>
             <td className="mod-list-cell mod-list-fomod">
                {mod.hasFomod() ? "Yes" : "No"}
            </td>
             <td className="mod-list-cell mod-list-order">
                {mod.getLoadOrder()}
            </td>
             <td className="mod-list-cell mod-list-notes">
                {mod.getNotes().length > 0 && <i className="fa-solid fa-list"></i>}
            </td>
        </tr>
    )
}