const express = require('express');
const multer = require('multer');
const path = require('node:path');

const app = express();

const upload = multer({ dest: 'uploads/' });
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname , 'public','index.html'))
})
app.post('/form', upload.single('img'), (req, res) => {
  console.log('BODY:', req.body); // ✅ { nombre_img: '...' }
  console.log('FILE:', req.file); // ✅ archivo

  res.json({ ok: true });
});

app.listen(3000, () => {
  console.log('Server on 3000');
});
app.post("/insert_product", (req, res) => {
 console.log('🔥🔥🔥 REQUEST RECIBIDA');
  

  
  

  upload(req, res, async (err) => {
    
          
         res.status(30).send('Ok')
   
  });
});
