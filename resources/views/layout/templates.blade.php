	{{-- Pagination template --}}
	<script type="text/template" id="pagination-tpl">
		<li class="arrow start-page"><a href="#">&lt;</a></li>
		<li class="arrow prev-page"><a href="#">Anterior</a></li>
		<% _.each( items, function(item) { %>
			<li class="<%= item.classes %>">
				<a href="#<%= item.indx %>"><%- item.title %></a>
			</li>
		<% }); %>
		<li class="arrow next-page"><a href="#">Siguiente</a></li>
		<li class="arrow end-page"><a href="#">&gt;</a></li>
	</script>