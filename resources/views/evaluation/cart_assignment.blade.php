<table id="table-list-sponsor" class="table table-striped">
	<thead>
		<tr>
			<th><span>&nbsp;</span></th>
			<th>Nombre</th>				
		</tr>	
	</thead>     	    	
	<tbody>
		@if(count($list) > 0)
			@foreach ($list as $index => $item)
				{{--*/ $item = (object) $item;/*--}}
				<tr>
					<td align="center" width="20%;">
						@include('/util/list/remove',array('layer' => 'event-list-sponsor')) 		
					</td>
					<td width="80%;">{{ $item->nombre_patrocinador}}</td>
				</tr>
			@endforeach
		@else
			<tr>
				<td align="center" colspan="3">No exiten Organizadores en el carrito.</td>
			</tr>	
		@endif
	</tbody>
</table> 