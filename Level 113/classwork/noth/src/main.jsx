// 1) განმარტეთ რატომ ვიყენებთ jsx ის თეგში className ატრიბუტს class ის ნაცვლად
//chven vicit rom jsx - reacti itargmena javascriptat xolo javascriptshi "class" gamoiyeneba classebis shesaqmnelad
//amitomac amisgamo errori rom ar gvkondes viyenebt classNames classis nacvlad

// 2) რა არის self-closing tag და რა მნიშვნელოვანი წესით განხვავდება jsx ის ესეთი თეგი html სგან
//htmlshi elementebi sheicaven rogorc gamxsnel ise damxurav tegebs tumca htmshic arsebobs iseti teg-ebic
//romlebic sheicaven mxolod gamsxsnel tegs mag <img> <br> romelsac self-closing teg ewodeba 
// igive ganmartbe akvs mas javascriptshi tumca ak erti wesi arsebobs tu chven htmshi vwerdit <img> ase
// reactshi mas bolos aucileblad unda davuwerot slash (/) anu: <img/> <br/>
  


// 3) როგორ ხდება ელემენტების დარენდერება react ით, დაწერეთ მაგალითი და თან ახსენით კარგად

//pirvel rigshi vaimportebt createRoots radgan shevdzlot ekranze htmlis elementebis gamotana
import { createRoot } from 'react-dom/client'

//amis shemdeg vkmnit imas rac gvinda rom davarenderot
const game = ( //vinaidan mravalxaziani kodia dagvchirdeba () 
    //da gvchirdeba mxolod erti outer elementi anu iseti elementi romelic sxva elementebs chaishenebs
    <div>
        <h1>Elden Ring</h1>
        <p>Released On: Feb 25, 2022</p>
        <p>A New World Created By Hidetaka Miyazaki And George R. R.
        Martin ELDEN RING, developed by FromSoftware, Inc. and BANDAI NAMCO Entertainment Inc., </p>
        <img src="src/assets/image.png" alt="" />
    </div>
)
//rendering
//vidzaxebt createroots romelsac gadavcem htmlis im elementebs romelshic unda gamobitanot-davarenderot game 
//getelementbyid-idit wamovigebt roots
//da mere .render() funkciit davarendereb games
createRoot(document.getElementById("root")).render(game)
