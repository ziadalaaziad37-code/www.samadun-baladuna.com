document.addEventListener('DOMContentLoaded', function() {
    // Menu Toggle Functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const dropdownMenu = document.querySelector('.dropdown-menu');
    
    if (menuToggle && dropdownMenu) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            this.setAttribute('aria-expanded', !isExpanded);
            dropdownMenu.classList.toggle('active');
            
            // تغيير الأيقونة بين القائمة والإغلاق
            const menuIcon = this.querySelector('.menu-icon');
            if (menuIcon.classList.contains('fa-bars')) {
                menuIcon.classList.replace('fa-bars', 'fa-times');
            } else {
                menuIcon.classList.replace('fa-times', 'fa-bars');
            }
        });
        
        // إغلاق القائمة عند النقر خارجها
        document.addEventListener('click', function(e) {
            if (!menuToggle.contains(e.target) && !dropdownMenu.contains(e.target)) {
                menuToggle.setAttribute('aria-expanded', 'false');
                dropdownMenu.classList.remove('active');
                const menuIcon = menuToggle.querySelector('.menu-icon');
                if (menuIcon.classList.contains('fa-times')) {
                    menuIcon.classList.replace('fa-times', 'fa-bars');
                }
            }
        });
        
        // منع إغلاق القائمة عند النقر داخلها
        dropdownMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    // وظيفة البحث في الخدمات
    const services = [
        { title: 'حمله ارجع صلي', icon: 'fas fa-pray', category: 'prayer', link: 'prayer.html' },
        { title: 'التبرعات الخيرية', icon: 'fas fa-hand-holding-heart', category: 'donation', link: 'donation.html' },
        { title: 'مواصلات', icon: 'fas fa-car', category: 'transport', link: 'transport.html' },
        { title: 'أطباء', icon: 'fas fa-user-md', category: 'medical', link: 'doctors.html' },
        { title: 'محامون', icon: 'fas fa-gavel', category: 'legal', link: 'lawyers.html' }
    ];

    const searchInput = document.getElementById('services-search');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.trim().toLowerCase();
            
            if (searchTerm.length > 0) {
                const filteredServices = services.filter(service => 
                    service.title.toLowerCase().includes(searchTerm)
                );
                
                // إخفاء جميع الخدمات
                document.querySelectorAll('.service-card').forEach(card => {
                    card.style.display = 'none';
                });
                
                // إظهار الخدمات التي تطابق البحث
                filteredServices.forEach(service => {
                    const matchingCards = document.querySelectorAll(`.service-card[data-category="${service.category}"]`);
                    matchingCards.forEach(card => {
                        card.style.display = 'block';
                        card.classList.add('highlight');
                        setTimeout(() => {
                            card.classList.remove('highlight');
                        }, 1000);
                    });
                });
            } else {
                // إظهار جميع الخدمات عند مسح البحث
                document.querySelectorAll('.service-card').forEach(card => {
                    card.style.display = 'block';
                });
            }
        });
    }

    // وظيفة السلايدر للأخبار والوظائف
    const sliderTrack = document.querySelector('.slider-track');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentSlide = 0;
    const slideCount = slides.length;
    
    function showSlide(index) {
        // إخفاء جميع الشرائح
        slides.forEach(slide => {
            slide.classList.remove('active-slide');
        });
        
        // إزالة النشاط من جميع النقاط
        dots.forEach(dot => {
            dot.classList.remove('active-dot');
        });
        
        // إظهار الشريحة الحالية
        slides[index].classList.add('active-slide');
        dots[index].classList.add('active-dot');
        
        // تحريك المسار
        if (sliderTrack) {
            sliderTrack.style.transform = `translateX(-${index * 100}%)`;
        }
        
        currentSlide = index;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % slideCount;
        showSlide(currentSlide);
    }
    
    function prevSlide() {
        currentSlide = (currentSlide - 1 + slideCount) % slideCount;
        showSlide(currentSlide);
    }
    
    // إضافة مستمعي الأحداث للأزرار
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }
    
    // إضافة مستمعي الأحداث للنقاط
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // التمرير التلقائي كل 5 ثوانٍ
    let slideInterval = setInterval(nextSlide, 5000);
    
    // إيقاف التمرير التلقائي عند التفاعل مع السلايدر
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
        
        // إيقاف التمرير التلقائي عند لمس السلايدر على الأجهزة المحمولة
        sliderContainer.addEventListener('touchstart', () => {
            clearInterval(slideInterval);
        });
        
        sliderContainer.addEventListener('touchend', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
    }
    
    // إظهار الشريحة الأولى في البداية
    if (slides.length > 0) {
        showSlide(0);
    }

    // التمرير السلس للروابط
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId.startsWith('#')) return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // منع زر الرجوع في المتصفح
    history.pushState(null, null, location.href);
    window.onpopstate = function() {
        history.go(1);
    };
});