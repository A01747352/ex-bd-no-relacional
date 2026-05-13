import Server from "./src/provider/Server";
import {PORT,NODE_ENV} from './src/config';
import express from 'express';
import cors from 'cors';

//Importar controllers
import ProyectoController from "./src/controllers/ProyectoController";
import ClienteController from "./src/controllers/ClienteController";
import ProveedorController from "./src/controllers/ProveedorController";
 //Integrar el proyecto

 const server:Server = new Server({
    port:PORT,
    env:NODE_ENV,
    middlewares:[
        express.json(),
        express.urlencoded({extended:true}),
        cors()
    ],
    controllers:[
        ProyectoController.instance,
        ClienteController.instance,
        ProveedorController.instance
    ]
 });
 server.init();
