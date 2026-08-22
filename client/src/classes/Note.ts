export default class Note
{
    private _id: number;
    private _modId: number;
    private _gameId: number;
    private _text: string;

    constructor (id: number, modId: number, gameId: number, text: string)
    {
        this._id = id;
        this._modId = modId;
        this._gameId = gameId;
        this._text = text;
    }

    public getId()
    {
        return this._id;
    }

    public getModId()
    {
        return this._modId;
    }

    public getGameId()
    {
        return this._gameId;
    }

    public getText()
    {
        return this._text;
    }
}