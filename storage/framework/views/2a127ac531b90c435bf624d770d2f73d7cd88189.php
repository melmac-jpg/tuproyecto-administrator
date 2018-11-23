<?php $__env->startSection('dashboard.content'); ?>
	<div class="row tp_row-content">
		
		<div class="row">
			<div id="dashboard-list" style="width: 100%">
				
			</div>
		</div>
	</div>

	<script type="text/template" id="dashboard-list-tpl">
		<div class="col-md-4 col-sm-4 col-xs-12">
			<div id="echart_<%- elementId %>" style="height:350px;"></div>
			<!-- <div class="x_panel"> -->
				<!-- <div class="x_title">
					<h2 class="text-capitalize"><%- title %></h2>
					<div class="clearfix"></div>
				</div>
				<div class="x_content">
				</div> -->
			<!-- </div> -->
		</div>
	</script>
<?php $__env->stopSection(); ?>

<?php echo $__env->make('dashboard.dashboard', array_except(get_defined_vars(), array('__data', '__path')))->render(); ?>