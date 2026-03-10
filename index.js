
/*const express = require('express')
const mongoose = require('mongoose')


const app = express()
const port = 3000

var indexRouter = require('./routers/index'); 
var chudeRouter = require('./routers/chude'); 
var taikhoanRouter = require('./routers/taikhoan'); 
var baivietRouter = require('./routers/baiviet'); 

/*app.get('/', (req, res) => {
  res.send('Trang Web NodeJs đầu tiên của Võ Văn Tỷ 123!')
})

const uri = 'mongodb+srv://admin:admin123@cluster0.zcn6uzv.mongodb.net/TrangTin';
mongoose.connect(uri).catch(err => console.log(err));

/*export const connectDB = async () =>{
    try {
        await mongoose.connect(
            "mongodb+srv://tydth235811_db_user:vovanty0405@cluster0.nq8fevn.mongodb.net/dev?appName=Cluster0"
        )
        console.log("Liên kết thành công!")
    } catch (error) {
        console.log("Lỗi khi kết nối CSDL", error)
        process.exit(1)
    }
}
connectDB();


app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

app.get('/', (req,res)=>{
    res.render('index', { 
        title: 'Trang chủ' 
    }); 
})

app.use('/', indexRouter); 
app.use('/chude', chudeRouter); 
app.use('/taikhoan', taikhoanRouter); 
app.use('/baiviet', baivietRouter); 

app.listen(port, () => {
  console.log(`Máy chủ đang chạy ở địa chỉ: http:/127.0.0.1: ${port}`)
})*/
var express = require('express'); 
var app = express(); 
var mongoose = require('mongoose'); 
var session = require('express-session')
var uri = 'mongodb+srv://admin:admin123@cluster0.zcn6uzv.mongodb.net/trangtin'; 
//var uri = 'mongodb+srv://admin:admin123@cluster0.zcn6uzv.mongodb.net/?appName=Cluster0'

 
var indexRouter = require('./routers/index'); 
var authRouter = require('./routers/auth'); 
var chudeRouter = require('./routers/chude'); 
var taikhoanRouter = require('./routers/taikhoan'); 
var baivietRouter = require('./routers/baiviet'); 

const dns = require('node:dns/promises');
dns.setServers(['8.8.8.8', '1.1.1.1']);
mongoose.connect(uri).then(async () => {
    console.log("Kết nối database thành công!")
    console.log("Đã thêm dữ liệu vào database")
})
.catch(err => console.log(err)); 

app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 

app.use(session({ 
    name: 'iNews',                          // Tên session (tự chọn) 
    secret: 'Mèo méo meo mèo meo',          // Khóa bảo vệ (tự chọn) 
    resave: false, 
    saveUninitialized: false, 
    cookie: { 
        maxAge: 30 * 24 * 60 * 60 * 1000    // Hết hạn sau 30 ngày 
    } 
})); 
 
app.use((req, res, next) => { 
    // Chuyển biến session thành biến cục bộ 
    res.locals.session = req.session; 
     
    // Lấy thông báo (lỗi, thành công) của trang trước đó (nếu có) 
    var err = req.session.error; 
    var msg = req.session.success; 
     
    // Xóa session sau khi đã truyền qua biến trung gian 
    delete req.session.error; 
    delete req.session.success; 
     
    // Gán thông báo (lỗi, thành công) vào biến cục bộ 
    res.locals.message = ''; 
    if (err) res.locals.message = '<span class="text-danger">' + err + '</span>'; 
    if (msg) res.locals.message = '<span class="text-success">' + msg + '</span>'; 
     
    next(); 
}); 


app.use('/', indexRouter); 
app.use('/', authRouter); 
app.use('/chude', chudeRouter); 
app.use('/taikhoan', taikhoanRouter); 
app.use('/baiviet', baivietRouter); 

app.listen(3000, () => { 
console.log('Server is running at http://127.0.0.1:3000'); 
});
