export type Compatibility = 
{
    modId: number;
    isCompatible: boolean;
    patch?: string;
}

export type ModOptions =
{
    id: number;
    nexusId: number;
    link: string;
    gameId: number;
    name: string;
    category: string;
    hasFomod: boolean;
    loadOrder: number;
    notes: string[];
    isValid: boolean;
    scanned: boolean;
    compatibility?: Compatibility;
    requires?: Mod[];
    requiredBy?: Mod[];
}

export default class Mod
{
    private _id: number;
    private _nexusId: number;
    private _link: string = "";
    private _gameId: number;
    private _name: string;
    private _category: string;
    private _hasFomod: boolean;
    private _loadOrder: number;
    private _notes: string[];
    private _isValid: boolean;
    private _scanned: boolean;
    private _compatibility?: Compatibility;
    private _requires: Mod[] = [];
    private _requiredBy: Mod[] = [];

    constructor(options: ModOptions) 
    {
        this._id = options.id;
        this._nexusId = options.nexusId;
        this._link = options.link;
        this._gameId = options.gameId;
        this._name = options.name;
        this._category = options.category;
        this._hasFomod = options.hasFomod;
        this._loadOrder = options.loadOrder;
        this._notes = options.notes;
        this._isValid = options.isValid;
        this._scanned = options.scanned;
        this._compatibility = options.compatibility;
        this._requires = options.requires ?? [];
        this._requiredBy = options.requiredBy ?? [];
    }

    public getId(): number
    {
        return this._id;
    }

    public getNexusId(): number
    {
        return this._nexusId;
    }

    public getLink(): string
    {
        return this._link;
    }

    public getGameId(): number
    {
        return this._gameId;
    }

    public getName(): string
    {
        return this._name;
    }

    public getCategory(): string
    {
        return this._category;
    }

    public hasFomod(): boolean
    {
        return this._hasFomod;
    }

    public getLoadOrder(): number
    {
        return this._loadOrder;
    }

    public getNotes(): string[]
    {
        return this._notes;
    }

    public isValid(): boolean
    {
        return this._isValid;
    }

    public isScanned(): boolean
    {
        return this._scanned;
    }

    public getCompatibility(): Compatibility | undefined
    {
        return this._compatibility;
    }

    public getRequires(): Mod[]
    {
        return this._requires;
    }

    public getRequiredBy(): Mod[]
    {
        return this._requiredBy;
    }

    public addRequirement(mod: Mod): void
    {
        if (!this._requires.includes(mod))
            this._requires.push(mod);
    }

    public addRequiredBy(mod: Mod): void
    {
        if (!this._requiredBy.includes(mod))
            this._requiredBy.push(mod);
    }
}