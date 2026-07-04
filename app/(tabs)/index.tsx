import { WebView } from "react-native-webview";

const html = `
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<style>
*{
margin:0;
padding:0;
box-sizing:border-box;
}

body{
font-family:Arial,sans-serif;
min-height:100vh;
background:linear-gradient(135deg,#0f2027,#203a43,#2c5364);
color:white;
text-align:center;
overflow-x:hidden;
}

.container{
max-width:420px;
margin:auto;
padding:25px;
}

.logo{
width:90px;
height:90px;
margin:auto;
border-radius:50%;
background:rgba(255,255,255,.1);
display:flex;
align-items:center;
justify-content:center;
font-size:40px;
}

h1{
margin-top:20px;
font-size:30px;
}

p{
margin-top:8px;
color:#ddd;
}

.card{
margin-top:30px;
background:rgba(255,255,255,.08);
padding:20px;
border-radius:20px;
}

.btn{
display:block;
text-decoration:none;
margin:15px 0;
padding:16px;
border-radius:50px;
font-size:17px;
font-weight:bold;
color:white;
background:#00c853;
}

.btn:nth-child(2){
background:#ff9800;
}

.btn:nth-child(3){
background:#2196f3;
}
</style>

</head>

<body>

<div class="container">

<div class="logo">📶</div>

<h1>AFNANE WIFI</h1>

<p>Bienvenue sur notre plateforme Hotspot Premium</p>

<div class="card">

<a class="btn" href="https://app.mikroot.com/">
👑 SERVER AFNANE WIFI
</a>

<a class="btn" href="https://msanipro227.mikhmonpro.com/admin.php?id=login">
🌐 MIKHMON PRO AFNANE WIFI
</a>

</div>

</div>

</body>
</html>
`;

export default function App() {
  return (
    <WebView
      originWhitelist={["*"]}
      source={{ html }}
    />
  );
}