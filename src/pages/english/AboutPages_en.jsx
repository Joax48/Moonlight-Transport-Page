import BlogPost from "../../components/BlogPost";

const contentHistory = `
Moonlight began in 1994, when José Rafael Garrón Velázquez and Juliette Madrigal Monge bought their first truck, where Mr. Garrón began working as an independent driver in the early years in the Sixaola area (Limón, Costa Rica), then he joined the Group Acón as a direct contractor to a farm called La Flor, today known as Carrandí C. Subsequently, it has grown with the Acón Family company to become the Group's largest transporter, providing service to more than 20 banana and pineapple farms.<br><br>
In order to provide a better service, in 2004 they acquired a property in Búfalo de Limón where they built a container terminal to be able to store the containers in transit to the cargo centers and manage their logistics.<br><br>
Today we are a solid and responsible company that has transportation, logistics, and storage services, backed by our great experience, specialized personnel, infrastructure, state-of-the-art equipment, and constant training.
`;

const contentSocial = `
Corporate social responsibility is the contribution to sustainable human development, through the commitment and trust of the company towards its employees and their families, towards society in general and towards the local community, seeking the quality of life of the entire community, in improving the living conditions and sustenance of the human capital of our company.<br><br>
Moonlight mainly contributes donations and social collaborations in the indigenous peoples of the Limón area, including mental health and the well-being of society.
`;

const contentNature = `
<p>In accordance with Law 8839, the law for comprehensive waste management, Moon light sends its waste motor oils and similar to ECO TRADING, S.A., a company authorized by the Ministry of Health, as well as the proper disposal of the filters, thanks to the Expert Diesel company that provides us with this service of the different types used by our equipment, as provided in Art. 38, subparagraph c), where said waste is subjected to a recycling process and recovery of the value of its waste.</p>

<h4>Reforestation</h4>
<p>There is a contract signed in 2012 with FONAFIFO (National Forest Financing Fund), based on Forestry Law No. 7575, in which they commit to providing environmental services for the development of forest protection activities in the 142.6 hectares that includes our Vizcaya farm, which is located in Costa Rica, Limón, Siquirres, Dos Bocas de Parismina farmhouse, these services include the reforestation of the farm, which was almost entirely cut down by squatters who were trying to seize it ; At the end of the reforestation, care will be taken to avoid events such as the one previously occurred.  <br><br>
The cultivation of abaca fiber as raw material is a certified and sustainable product that is used for products that reduce environmental impact since it has a growing market because it helps to reduce climate change.</p>
`;

function AboutPages({ topic }) {
  // Mapeo de topic a contenido y props para BlogPost
  const posts = {
    history: {
      imgSrc: "/src/assets/mct/img3.jpg",
      imgAlt: "History of Moonlight",
      title: "History of Moonlight",
      content: contentHistory,
      linkReturn: "/en/acerca",
      linkNext: "/en/blogs/responsabilidad-social",
      textReturn: "Return",
      textNext: "Read Next?"
    },
    social: {
      imgSrc: "/src/assets/mct/ind.JPG",
      imgAlt: "Social responsibility",
      title: "Social responsibility",
      content: contentSocial,
      linkReturn: "/en/acerca",
      linkNext: "/en/blogs/medio-ambiente",
      textReturn: "Return",
      textNext: "Read Next?"
    },
    nature: {
      imgSrc: "/src/assets/vizcaya/viz12.jpg",
      imgAlt: "Our commitment to the environment",
      extraTitle: "Our commitment to the environment",
      title: "Environmental care",
      content: contentNature,
      linkReturn: "/en/acerca",
      linkNext: "/en/blogs/historia",
      textReturn: "Return",
      textNext: "Read Next?"
    }
  };

  // Elegimos el post que corresponde al topic, o uno por defecto
  const post = posts[topic] || posts.history;

  return <BlogPost {...post} />;
}

export default AboutPages;
