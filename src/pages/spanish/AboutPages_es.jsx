import BlogPost from "../../components/BlogPost";

const contentHistory = `
Moonlight se inicia en 1994, cuando José Rafael Garrón Velázquez y Juliette Madrigal Monge compran su primer camión, donde el Sr. Garrón inicia trabajando como chofer independiente en los  primeros años en la Zona de Sixaola (Limón, Costa Rica), luego ingresó al Grupo Acón como contratista directo a una Finca llamada La Flor, hoy conocida como Carrandí C. Posteriormente ha tenido un crecimiento con la empresa de la Familia Acón hasta convertirse en el mayor transportista del Grupo, dando servicio a más de 20 fincas de banano y piña.
<br><br>
Para poder brindar un mejor servicio, en el 2004 adquirieron una propiedad en Búfalo de Limón donde construyeron una terminal de contenedores para poder almacenar los contenedores en tránsito hacia los centros de carga y manejar la logística de estos.<br><br>
Hoy somos una empresa sólida y responsable que cuenta con servicios de transporte, logística y almacenamiento, respaldados en nuestra gran experiencia, personal especializado, infraestructura, equipo de punta y capacitación constante.
`;

const contentSocial = `
La responsabilidad social empresarial es la contribución al desarrollo humano sostenible, a través del compromiso y la confianza de la empresa hacia sus empleados y sus familias, hacia la sociedad en general y hacia la comunidad local, procurando la calidad de vida de toda la comunidad, en mejora de las condiciones de vida y sustento del capital humano de nuestra empresa.
`;

const contentNature = `
<p>Conforme a la ley 8839, ley para la gestión integral de residuos, Moon light hace llegar sus residuos de aceites de motor y afines a ECO TRADING, S.A., empresa autorizada por el ministerio de salud, así como el desecho apropiado de los filtros, gracias a la empresa Expert Diesel que nos brinda este servicio de los diferentes tipos que utilizan nuestros equipos, tal como lo dispone el Art. 38, inciso c), donde dichos residuos son sometidos a un proceso de reciclaje y recuperación del valor de sus desechos.</p>

<h4>Reforestación</h4>
<p>Se cuenta con un contrato firmado en 2012 con FONAFIFO (Fondo nacional de financiamiento forestal), fundamentado en la ley forestal N°7575, en el cual se comprometen a prestar servicios ambientales para el desarrollo de actividades de protección de bosque en las 142.6 hectáreas que comprende nuestra finca Vizcaya, la cual se encuentra ubicada en Costa Rica, Limón, Siquirres, caserío Dos Bocas de Parismina, dichos servicios comprende la reforestación de la finca, la cual fue talada casi en su totalidad por unos precaristas que intentaban apoderarse de la misma; al culminar con la reforestación se procederá con el cuidado de la misma para evitar acontecimientos como el anteriormente ocurrido.<br/><br/>
El cultivo de fibra abacá como materia prima es un producto certificado y sostenible que se utiliza para productos que disminuyen el impacto ambiental ya que cuenta con un mercado en crecimiento porque ayuda a la disminución del cambio climático.</p>
`;

function AboutPages({ topic }) {
  // Mapeo de topic a contenido y props para BlogPost
  const posts = {
    history: {
      imgSrc: "/src/assets/mct/img3.jpg",
      imgAlt: "Historia de Moonlight",
      title: "Historia de Moonlight",
      content: contentHistory,
      linkReturn: "/acerca",
      linkNext: "/blogs/responsabilidad-social",
      textReturn: "Regresar",
      textNext: "Leer siguiente?",
      lang: "es"
    },
    social: {
      imgSrc: "/src/assets/mct/ind.JPG",
      imgAlt: "Responsabilidad Social",
      title: "Responsabilidad Social",
      content: contentSocial,
      linkReturn: "/acerca",
      linkNext: "/blogs/medio-ambiente",
      textReturn: "Regresar",
      textNext: "Leer siguiente?",
      lang: "es"
    },
    nature: {
      imgSrc: "/src/assets/vizcaya/viz12.jpg",
      imgAlt: "Compromiso con la naturaleza",
      extraTitle: "Nuestro compromiso con la naturaleza",
      title: "Cuidado ambiental",
      content: contentNature,
      linkReturn: "/acerca",
      linkNext: "/blogs/historia",
      textReturn: "Regresar",
      textNext: "Leer siguiente?",
      lang: "es"
    }
  };

  // Elegimos el post que corresponde al topic, o uno por defecto
  const post = posts[topic] || posts.history;

  return <BlogPost {...post} />;
}

export default AboutPages;
