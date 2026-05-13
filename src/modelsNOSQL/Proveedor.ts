import { modelOptions, prop, getModelForClass } from "@typegoose/typegoose";

@modelOptions({
    schemaOptions: {
        collection: 'proveedores',
        timestamps: false
    }
})

export class Proveedor {
    @prop({ required: true, trim: true })
    public razon_social!: string;
    @prop({ required: true, trim: true })
    public contacto_principal!: string;
    @prop({ required: true })
    public calificacion!: string;
}

export const ProveedorModel = getModelForClass(Proveedor);
