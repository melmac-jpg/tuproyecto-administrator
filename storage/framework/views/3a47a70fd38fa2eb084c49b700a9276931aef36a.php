<?php $__env->startSection('content'); ?>
    <section id="user-wrapper">
        <section id="user-content" class="user-content">
            
            <?php echo $__env->yieldContent('users.content'); ?>
        </section>
    </section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>