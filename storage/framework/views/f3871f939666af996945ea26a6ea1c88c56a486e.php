<?php $__env->startSection('content'); ?>
    <section id="role-wrapper">
        <section id="role-content" class="role-content">
            
            <?php echo $__env->yieldContent('roles.content'); ?>
        </section>
    </section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>