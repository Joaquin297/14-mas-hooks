import React, { useState } from 'react'
import { useFrom } from '../hooks/useFrom'

export const MiFormulario = () => {

    const {formulario,enviado,cambiado} = useFrom ({});

  return (
    <div>
      <h1>Formulario</h1>
      <p>formulario para guardar datos en curso</p>
      <p>Curso guardado:</p>
      <pre>{JSON.stringify(formulario, null, 2)}</pre>

      <form onSubmit={enviado} className="mi-formulario">
        <input type="text" name="titulo" onChange={cambiado} placeholder="Titulo:" />
        <input type="number" name="anio" onChange={cambiado} placeholder="Año publicacion:" />
        <textarea name="descripcion" onChange={cambiado} placeholder="Descripcion:" />
        <input type="text" name="autor" onChange={cambiado} placeholder="Autor:" />
        <input type="email" name="email" onChange={cambiado} placeholder="Correo de contacto:" />
        
        <input type="submit" value="enviar" />
      </form>
    </div>
  )
}

export default MiFormulario
