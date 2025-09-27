$(document).ready(function() {
    // Khởi tạo AOS
    AOS.init({
        duration: 800,
        easing: 'slide',
        once: true
    });

    // Tải header và footer
    $("#header-placeholder").load("header.html");
    $("#footer-placeholder").load("footer.html");

    // Xử lý sự kiện submit form đăng nhập
    $('#login-form').on('submit', function(event) {
        event.preventDefault();  // Ngăn chặn trang reload

        var username = $('#username').val();  // Lấy giá trị tài khoản
        var password = $('#password').val();  // Lấy giá trị mật khẩu

        // Kiểm tra tài khoản và mật khẩu
        if (username === 'user' && password === 'passwordd') {
            alert('Đăng nhập thành công');
            window.location.href = 'shop.html';  // Chuyển đến trang chính
        } else {
            alert('Sai tài khoản hoặc mật khẩu');
        }
    });

    // Khởi tạo Owl Carousel
    $('.nonloop-block-3').owlCarousel({
        center: false,
        items: 1,
        loop: false,
        stagePadding: 15,
        margin: 20,
        nav: true,
        navText: ['<span class="icon-arrow_back">', '<span class="icon-arrow_forward">'],
        responsive: {
            600: { margin: 20, items: 2 },
            1000: { margin: 20, items: 3 },
            1200: { margin: 20, items: 3 }
        }
    });

    // Xử lý menu di động
    var siteMenuClone = function() {
        $('<div class="site-mobile-menu"></div>').prependTo('.site-wrap');
        $('<div class="site-mobile-menu-header"></div>').prependTo('.site-mobile-menu');
        $('<div class="site-mobile-menu-close"></div>').prependTo('.site-mobile-menu-header');
        $('<div class="site-mobile-menu-logo"></div>').prependTo('.site-mobile-menu-header');
        $('<div class="site-mobile-menu-body"></div>').appendTo('.site-mobile-menu');

        $('.js-logo-clone').clone().appendTo('.site-mobile-menu-logo');
        $('<span class="ion-ios-close js-menu-toggle"></span>').prependTo('.site-mobile-menu-close');

        $('.js-clone-nav').each(function() {
            var $this = $(this);
            $this.clone().attr('class', 'site-nav-wrap').appendTo('.site-mobile-menu-body');
        });

        setTimeout(function() {
            var counter = 0;
            $('.site-mobile-menu .has-children').each(function(){
                var $this = $(this);
                $this.prepend('<span class="arrow-collapse collapsed">');
                $this.find('.arrow-collapse').attr({
                    'data-toggle': 'collapse',
                    'data-target': '#collapseItem' + counter,
                });
                $this.find('> ul').attr({
                    'class': 'collapse',
                    'id': 'collapseItem' + counter,
                });
                counter++;
            });
        }, 1000);

        $('body').on('click', '.arrow-collapse', function(e) {
            var $this = $(this);
            if ($this.closest('li').find('.collapse').hasClass('show')) {
                $this.removeClass('active');
            } else {
                $this.addClass('active');
            }
            e.preventDefault();
        });

        $(window).resize(function() {
            var w = $(this).width();
            if (w > 768) {
                if ($('body').hasClass('offcanvas-menu')) {
                    $('body').removeClass('offcanvas-menu');
                }
            }
        });

        $('body').on('click', '.js-menu-toggle', function(e) {
            e.preventDefault();
            $('body').toggleClass('offcanvas-menu');
            $(this).toggleClass('active');
        });

        // click outside offcanvas
        $(document).mouseup(function(e) {
            var container = $(".site-mobile-menu");
            if (!container.is(e.target) && container.has(e.target).length === 0) {
                if ($('body').hasClass('offcanvas-menu')) {
                    $('body').removeClass('offcanvas-menu');
                }
            }
        });
    }; 
    siteMenuClone();

    // Xử lý tăng/giảm số lượng
    var sitePlusMinus = function() {
        $('.js-btn-minus').on('click', function(e){
            e.preventDefault();
            var $input = $(this).closest('.input-group').find('.form-control');
            var value = Math.max(0, parseInt($input.val()) - 1);
            $input.val(value);
        });

        $('.js-btn-plus').on('click', function(e){
            e.preventDefault();
            var $input = $(this).closest('.input-group').find('.form-control');
            var value = parseInt($input.val()) + 1;
            $input.val(value);
        });
    };
    sitePlusMinus();

    // Khởi tạo thanh trượt giá cả
    var siteSliderRange = function() {
        $("#slider-range").slider({
            range: true,
            min: 0,
            max: 500,
            values: [75, 300],
            slide: function(event, ui) {
                $("#amount").val("$" + ui.values[0] + " - $" + ui.values[1]);
            }
        });
        $("#amount").val("$" + $("#slider-range").slider("values", 0) + " - $" + $("#slider-range").slider("values", 1));
    };
    siteSliderRange();

    // Khởi tạo Magnific Popup
    var siteMagnificPopup = function() {
        $('.image-popup').magnificPopup({
            type: 'image',
            closeOnContentClick: true,
            closeBtnInside: false,
            fixedContentPos: true,
            mainClass: 'mfp-no-margins mfp-with-zoom', // class to remove default margin from left and right side
            gallery: {
                enabled: true,
                navigateByImgClick: true,
                preload: [0, 1] // Will preload 0 - before current, and 1 after the current image
            },
            image: {
                verticalFit: true
            },
            zoom: {
                enabled: true,
                duration: 300 // don't forget to change the duration also in CSS
            }
        });

        $('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
            disableOn: 700,
            type: 'iframe',
            mainClass: 'mfp-fade',
            removalDelay: 160,
            preloader: false,
            fixedContentPos: false
        });
    };
    siteMagnificPopup();
});
