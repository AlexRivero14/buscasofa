import React from 'react'
import './About.css'

const About = () => {
    
    return (
    <div className="about-container">
        <h1>Acerca de nosotros</h1>
        <div id="info">
            <p className="numero-equipo">Equipo nº 23</p>
            <ul className="miembros">
                <li>
                    <strong className="nombre-miembro">Alejandro Rivero</strong>
                    <p className="aportacion">Desarrollo frontend y pruebas Cypress</p>
                </li>
                <li>
                    <strong className="nombre-miembro">Alberto Bacigalupe</strong>
                    <p className="aportacion">Desarrollo de componentes y estilos</p>
                </li>
                <li>
                    <strong className="nombre-miembro">Ivan Martinez</strong>
                    <p className="aportacion">Integración con la API y gestión de datos</p>
                </li>
                <li>
                    <strong className="nombre-miembro">Juan Carlos Garcia</strong>
                    <p className="aportacion">Configuración del proyecto y documentación</p>
                </li>
            </ul>
        </div>
    </div>
    )
}

export default About