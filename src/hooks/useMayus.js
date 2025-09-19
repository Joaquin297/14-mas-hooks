import { useState } from "react";

export const useMayus = (texto) => {
    const [mitexto, setMitexto] = useState(texto); // CORREGIDO

    const mayusculas = () => {
        setMitexto(mitexto.toUpperCase());  
    }

    const minusculas = () => {
        setMitexto(mitexto.toLowerCase());  
    }

    const concatenar = (added) => {
        setMitexto(mitexto + added);
    }

    return {
        estado: mitexto,
        mayusculas,
        minusculas,
        concatenar
    };
}
