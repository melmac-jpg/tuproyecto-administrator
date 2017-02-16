/**
* Class ProgramDetailView extends of Backbone View
* @author TuProyecto || Desarrolladora : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramDetailView = Backbone.View.extend({

        el: '#programs-content',
        template: _.template( ($('#program-detail-tpl').html() || '') ),
        templateConfirm: _.template( ($('#turn-confirm-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .data-export': 'onFilterExport',
            'click .confirm-turn': 'onConfirm'
        },
        parameters: {
            dataFilter: {},
            tab: 'general'
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if(!_.isUndefined(opts) && _.isObject(opts.parameters))
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Events Listener
            this.listenTo( this.model, 'change', this.render );
            // this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            var attributes = this.model.toJSON();
            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$formFilters = this.$('#form-participants-filter');

            this.$searchordenEntrepreneurship = this.$('#emprendimiento');
            this.$searchordenEmail = this.$('#email');
            this.$searchordenPhase = this.$('#phase');
            this.$searchordenNotified = this.$('#visualizacion');
            this.$searchordenSortby = this.$('#sortby');
            this.$searchordenScoring = this.$('#scoring');
            this.$searchordenSortby_2 = this.$('#sortby_2');
            this.$searchordenScoring_2 = this.$('#scoring_2');
            this.$searchordenNumber = this.$('#number_register');

            this.dataFilter = window.Misc.formToJson(this.$formFilters);
            this.dataFilter.program = this.model.get('codigo_convocatoria');
            this.dataFilter.tab = this.parameters.dataFilter.tab;

            // overwrite model id attribute
            if( this.model.changed.codigo_convocatoria !== undefined ) {
                // Overwrite id attribute of the model
                this.model.idAttribute = 'codigo_convocatoria';
                this.model.set( {'codigo_convocatoria': this.model.get('codigo_convocatoria')}, {'silent':true} );

                // reference to views
                this.referenceViews();
            }
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {

            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger();

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            // var _this = this;
            var data = {
            },
            _this = this

            this.$participantsSearchTable = this.$('#participants-search-table');

            this.participantsSearchTable = this.$participantsSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                // paging: false,
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.usuario.index') ),
                    data: function( data ) {
                        data.program = _this.model.get('codigo_convocatoria');
                        data.emprendimiento = _this.$searchordenEntrepreneurship.val();
                        data.email = _this.$searchordenEmail.val();
                        data.phase = _this.$searchordenPhase.val();
                        data.visualizacion = _this.$searchordenNotified.val();
                        data.sortby = _this.$searchordenSortby.val();
                        data.scoring = _this.$searchordenScoring.val();
                        data.number_register = _this.$searchordenNumber.val();
                        data.sortby_2 = _this.$searchordenSortby_2.val();
                        data.scoring_2 = _this.$searchordenScoring_2.val();
                    }
                },
                columns: [
                    { data: 'numero_registro_convocatoria', name: 'numero_registro_convocatoria' },
                    { data: 'nombre_entidad', name: 'nombre_entidad' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_electronico', name: 'correo_electronico' },
                    { data: 'fecha_registro_fase_usuario', name: 'fecha_registro_fase_usuario' },
                    { data: 'nombre_fase', name: 'nombre_fase' },
                    { data: 'total_evaluation', name: 'total_evaluation' },
                    { data: 'codigo_registro_fase_usuario', name: 'codigo_registro_fase_usuario' },
                    { data: 'codigo_usuario', name: 'codigo_usuario' },
                    { data: 'codigo_registro_fase_usuario', name: 'codigo_registro_fase_usuario' },
                    { data: 'codigo_registro_fase_usuario', name: 'codigo_registro_fase_usuario'}
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 6,
                        render: function ( data, type, full, row ) {
                            return full.total_evaluation;
                        }
                    },
                    {
                        targets: 7,
                        orderable: false,
                        render: function ( data, type, full, row ) { 

                            if( full.visualizacion_usuario ) {
                                return '<a href="#" title="Desactivar notificación" class="btn btn-default btn-xs confirm-turn" data-turn="false" data-register="'+full.codigo_registro_fase_usuario+'" data-scoring="'+full.total_evaluation+'" > <i class="fa fa-toggle-on"></i></a>';
                            }else {
                                return '<a href="#" title="Activar notificación" class="btn btn-default btn-xs confirm-turn" data-turn="true" data-register="'+full.codigo_registro_fase_usuario+'" data-scoring="'+full.total_evaluation+'"> <i class="fa fa-toggle-off"></i></a>';
                            }
                        }
                    },
                    {
                        targets: 8,
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlPlatform('encuesta/revision/'+full.url_encuesta+'/'+full.codigo_usuario) + '" title="Ver aplicación" class="btn btn-default btn-xs" target="_blank"><i class="fa fa-file-text"></i></a>';
                        }
                    },
                    {
                        targets: 9,
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlPlatform('proyecto/'+full.nickname_usuario+'/convocatorias') + '" title="Ver resultado" class="btn btn-default btn-xs" target="_blank"><i class="fa fa-tachometer"></i></a>';
                        }
                    },
                    {
                        targets: 10,
                        orderable: false,
                        render: function ( data, type, full, row ) {

                            if(full.codigo_fase == window._tp.getPhases['two_challenge']) {
                                return '<a href="' + window.Misc.urlFull(Route.route('convocatoria.fase.documentador.show', {'documentador': full.codigo_registro_fase_usuario})) + '" title="Documentador" class="btn btn-default btn-xs" target="_blank"><i class="fa fa-pencil-square-o"></i></a>';
                            }else{
                                return '';
                            }
                        }
                    }
                ]
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
             window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': true
            });
        },

        search: function(e) {
            e.preventDefault();
            this.participantsSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchordenEntrepreneurship.val('');
            this.$searchordenEmail.val('');
            this.$searchordenPhase.val('');
            this.$searchordenNotified.val('');
            this.$searchordenSortby.val('');
            this.$searchordenScoring.val('');
            this.$searchordenNumber.val('');
            this.$searchordenSortby_2.val('');
            this.$searchordenScoring_2.val('');

            this.participantsSearchTable.ajax.reload();
        },

        /**
        * confirm turn
        */
        onConfirm: function (e) {
            e.preventDefault();

            this.participantProgramModel = new app.ParticipantProgramModel();

            var data = {
                turn: $(e.currentTarget).data('turn'),
                codigo_registro_fase_usuario: $(e.currentTarget).data('register')
            },
            _this = this

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                model: this.model, 
                parameters: {
                    template: this.templateConfirm(this.model.toJSON()) ,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.participantProgramModel.save( data, {patch: true, wait:true,
                            success: function (model, resp) {

                                // complete proccess
                                window.Misc.removeSpinner({ 
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    txt = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

                                    var listError = '<ul>';

                                    $.each(resp.errors, function(field, item) {
                                         listError += '<li>'+ item[0] +'</li>';
                                    });
                                    listError += '</ul>';

                                    txt = listError;
                                }
                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        new PNotify({
                                            title: 'Estado...',
                                            text:  txt,
                                            type: 'success',
                                            addclass: "stack-custom2"

                                        });
                                    _this.participantsSearchTable.ajax.reload( null, false );
                                    }else{
                                       new PNotify({
                                            title: 'Error!',
                                            text: txt
                                        });
                                    }
                                }
                            }
                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        /**
        * on filter export
        */
        onFilterExport: function (e) {
            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            data.program = this.model.get('codigo_convocatoria');

            switch( this.model.get('codigo_convocatoria') ){
                case window._tp.getProgram['invitation_entrepreneurs']:
                     window.Misc.redirect( window.Misc.urlFull( Route.route( 'convocatoria.reporte.index', data) ) );
                    break;
                case window._tp.getProgram['award_innova']:
                    window.Misc.redirect( window.Misc.urlFull( Route.route( 'convocatoria.reporteinnova', data) ) );
                    break;
                case window._tp.getProgram['participants_only']:
                    window.Misc.redirect( window.Misc.urlFull( Route.route( 'convocatoria.reporteinnova', data) ) );
                    break;
                // default window._tp.getProgram['invitation_entrepreneurs'] break;
            }
        }
   });

})(jQuery, this, this.document);
