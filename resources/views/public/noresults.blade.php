<div class="no-results-filter hidesoft">
	@if( isset($message) )
		<p>{!! $message !!}</p>
	@else
		<p>{{ Lang::get('app.noresults') }}</p>
	@endif
</div>