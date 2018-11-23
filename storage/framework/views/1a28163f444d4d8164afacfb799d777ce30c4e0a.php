<?php $__env->startSection('content'); ?>
    <section id="project-wrapper">
        <section id="entity-content" class="project-content">
            
            <?php echo $__env->yieldContent('projects.content'); ?>
        </section>
    </section>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('layout.layout', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>