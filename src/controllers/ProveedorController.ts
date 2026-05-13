import { Request, Response } from "express";
import AbstractController from "./AbstractController";
import { ProveedorModel } from "../modelsNOSQL/Proveedor";

export default class ProveedorController extends AbstractController {
    private static _instance: ProveedorController;

    public static get instance(): ProveedorController {
        return this._instance ||
            (this._instance = new this("Proveedor"));
    }

    protected initRoutes(): void {
        this.router.get('/listarProveedores',
            this.getListarProveedores.bind(this));
        this.router.post('/crearProveedor',
            this.postCrearProveedor.bind(this));
    }

    private async getListarProveedores(req: Request, res: Response): Promise<void> {
        try {
            const proveedores = await ProveedorModel.find();
            res.status(200).json(proveedores);
        } catch (err) {
            console.log(err);
            res.status(500).json(err);
        }
    }

    private async postCrearProveedor(req: Request, res: Response): Promise<void> {
        try {
            console.log(req.body);
            await ProveedorModel.create(req.body);
            res.status(200).json({ message: "Proveedor creado exitosamente" });
        } catch (err) {
            console.log(err);
            res.status(500).json(err);
        }
    }
}
