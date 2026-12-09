const API_URL = "http://localhost:3000/apiasdasd";
import {consoleLog,consoleError} from "./logService";


async function fetchBugs(signal){
    try {
        const result = await fetch(API_URL+"/bugs",{signal:signal});
        if(!result.ok){
            throw new Error("La respuesta ha sido fallida");
        }
        const data = await result.json();
        consoleLog(data);
        return data;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }

    }
}

async function register(data) {
    try {
        console.log("data",data)
        const result = await fetch(API_URL+"/auth/register",{
            method: "POST",
            body:JSON.stringify(data)
        })
        if(!result.ok){
            throw new Error("La respuesta ha sido fallida");
        }
        const resultData = await result.json();
        consoleLog(resultData);
        return resultData;
    } catch (e) {
        consoleError(e);
        return {
            error: {
                name: e.name,
                message: e.message
            }
        }
    }
}

export {
    fetchBugs,
    register
}