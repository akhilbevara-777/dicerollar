const nene=document.getElementById("dicedisplay");
function rolldice()
{
   const imageee=document.getElementById("imageee");
     const rolla=Math.floor(Math.random() * 6)+1;
  nene.innerHTML=rolla;
    imageee.style.display="block";
  imageee.src=`dice_images/${rolla}.png`;
}