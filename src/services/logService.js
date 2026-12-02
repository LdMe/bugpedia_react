const ENVIRONMENT = "development";

export function consoleLog(data){
    if(ENVIRONMENT === "development"){
        console.log(data);
    }
}

export function consoleError(data){
    if(ENVIRONMENT === "development"){
        console.error(data);
    }
}