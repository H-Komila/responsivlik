 

<script>
  AOS.init();
</script>
        
 
 
 
 
 
 
        document.querySelector('.bars').addEventListener('click', function() {
            this.classList.toggle('active');
            document.querySelector('.header__list').classList.toggle('active');
            
            // Animate menu items
            const menuItems = document.querySelectorAll('.header__item');
            menuItems.forEach((item, index) => {
    
            });
        });
        
        // Close menu when clicking on a link
        document.querySelectorAll('.header__item').forEach(item => {
            item.addEventListener('click', function() {
                document.querySelector('.bars').classList.remove('active');
                document.querySelector('.header__list').classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            const headerList = document.querySelector('.header__list');
            const bars = document.querySelector('.bars');
            
            if (!headerList.contains(event.target) && !bars.contains(event.target) && headerList.classList.contains('active')) {
                bars.classList.remove('active');
                headerList.classList.remove('active');
            }
        });