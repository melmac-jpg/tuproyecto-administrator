@extends('reports.layout', ['title' => $title])

@section('content')
	<table class="global" border="0" cellspacing="0" cellpadding="0">
		<tbody>
			<tr>
				<td width="25%">Nombre del empresario o emprendedor</td>
				<td width="25%">{{ $user->user_name }}</td>
				<td width="25%">Identificación</td>
				<td width="25%">{{-- $answers->where('question_id', 1223)->first()->answer --}}</td>
			</tr>
		</tbody>
	</table>
@stop