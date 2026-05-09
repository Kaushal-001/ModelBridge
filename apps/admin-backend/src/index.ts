import { app } from "./app";
import {cors} from "@elysiajs/cors"

app.use(cors({
    origin: 'http://localhost:4041',
    credentials: true,
})).listen(4001)

