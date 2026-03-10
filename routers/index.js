var express = require('express'); 
var router = express.Router(); 
 
// GET: Trang chủ 
router.get('/', async (req, res) => { 
    res.render('index', { 
        title: 'Trang chủ' 
    }); 
}); 

// GET: Tin mới nhất
router.get('/tinmoi', async (req, res) => {
	res.render('tinmoinhat', {
		title: 'Tin mới nhất'
	});
});

// POST: Kết quả tìm kiếm
router.post('/timkiem', async (req, res) => {
	var tukhoa = req.body.tukhoa;
	
	// Xử lý tìm kiếm bài viết
	var bv = [];
	
	res.render('timkiem', {
		title: 'Kết quả tìm kiếm',
		baiviet: bv,
		tukhoa: tukhoa
	});
});
 
// GET: Lỗi 
router.get('/error', async (req, res) => { 
    res.render('error', { 
        title: 'Lỗi' 
    }); 
}); 
 
// GET: Thành công 
router.get('/success', async (req, res) => { 
    res.render('success', { 
        title: 'Hoàn thành' 
    }); 
}); 
 
module.exports = router; 