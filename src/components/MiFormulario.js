import React, { useState } from 'react'

export const MiFormulario = () => {
  const [formulario, setFormulario] = useState({});

  const serializarFormulario = (formulario) => {
    const formData = new FormData(formulario);
    const objetoCompleto = {};

    for (let [name, value] of formData) {
      objetoCompleto[name] = value;
    }

    return objetoCompleto;
  }

  const enviado = (e) => {
    e.preventDefault();

    let curso = {
      titulo: e.target.titulo.value,
      anio: e.target.anio.value,
      descripcion: e.target.descripcion.value,
      autor: e.target.autor.value,
      email: e.target.email.value
    }

    console.log(serializarFormulario(e.target));
    setFormulario(curso);
  }

  const cambiado = ({ target }) => {
    const { name, value } = target;

    setFormulario({
      ...formulario,
      [name]: value
    });
  }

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
