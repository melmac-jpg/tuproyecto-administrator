/**
* Class EventCreateEditView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.EventCreateEditView = Backbone.View.extend({
        el: '#events-content',
        template: _.template( ($('#participants-event-grid-tpl').html() || '') ),
        events: {
            'click .btn-clear': 'clear',
            'click .btn-search': 'search',
            'submit #form-event': 'addEvent',
            'click .confirm-turn': 'onConfirm',
            'click .round-button': 'onAddOrganizer',
            'click #twitter-tab': 'onRenderViewTabTwitter',
            'apply.daterangepicker #fecha_evento': 'onDate',
            'click #facebook-tab': 'onRenderViewTabFacebook'
        },
        parameters: {
            //
        },

        /**
        * Constructor Method
        */
        initialize: function(opts){

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.organizer = new app.OrganizerModel();

            // Events Listener
            this.listenTo( this.model, 'request', this.loadSpinner );
            this.listenTo( this.model, 'sync', this.responseServer );
        },

        /*
        * Render View Element
        */
        render: function() {
            // Reference to elements
            this.$formCreate = this.$('#form-event');
            this.$wrapperOrganizers = this.$('#wrapper-render-organizers');
            // this.$wrapperParticipants = this.$('#participants-event-grid');

            this.referenceViews();
            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // input mask
            this.$(":input").inputmask();
        },

        /**
        * reference to views
        */
        referenceViews: function () {
            this.eventOrganizerView = new app.EventOrganizerView({
                el: this.$wrapperOrganizers,
                model: this.model,
                collection: this.collection
            });

            this.eventOrganizerView.render();


            if( this.$('#section-channel-content').length > 0 ){
                // Render multiselect channel content
                this.channelContentView = new app.ChannelContentView({
                    el: this.$('#section-channel-content'),
                    parameters:{
                        id_contenido: this.model.get('codigo_evento'),
                        tipo_contenido: window._tp.getModule['calendar']
                    }
                });
            }

            
            if(this.model.id){
                this.$('#participants-event-grid').html( this.template() );
                this.$searchEmail = this.$('#correo_electronico');
                this.$searchIdentification = this.$('#identificacion_usuario');
                this.renderParticipants();
                
                this.eventSeoView = new app.EventSeoView({
                    model: this.model
                });
                this.eventSeoView.render();
            }
        },

        /**
        * Render view tap facebook
        */
        onRenderViewTabFacebook: function () {
            // Tab facebook
            if ( this.socialSeoView instanceof Backbone.View ){
                this.socialSeoView.stopListening();
                this.socialSeoView.undelegateEvents();
            }

            this.socialSeoView = new app.SocialSeoView({
                el: '#tab_facebook',
                model: this.model,
                parameters: {
                    social: 'facebook',
                    fieldimage: 'imagen_facebook',
                    data: {
                        nombre: this.model.get('nombre_facebook'),
                        imagen: this.model.get('imagen_facebook'),
                        descripcion: this.model.get('descripcion_facebook')
                    }
                }
            });
            this.socialSeoView.render();
        },

        /**
        * Render view tap twitter
        */
        onRenderViewTabTwitter: function () {
            if ( this.socialSeoView instanceof Backbone.View ){
                this.socialSeoView.stopListening();
                this.socialSeoView.undelegateEvents();
            }

            // Tab twitter
            this.socialSeoView = new app.SocialSeoView({
                el: '#tab_twitter',
                model: this.model,
                parameters: {
                    social: 'twitter',
                    fieldimage: 'imagen_twitter',
                    data: {
                        nombre: this.model.get('nombre_twitter'),
                        imagen: this.model.get('imagen_twitter'),
                        descripcion: this.model.get('descripcion_twitter')
                    }
                }
            });
            this.socialSeoView.render();
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$('#section-content') );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            window.Misc.removeSpinner({
                wrap: this.$('#section-content'),
                direct: false
            });

            // response success or error
            var type = resp.success ? 'success' : 'alert',
                text = resp.success ?
                        (resp.message !== undefined ? resp.message : '...')
                            : resp.errors;

            if( _.isObject( resp.errors ) ) {

                var listError = '<ul>';

                $.each(resp.errors, function(field, item) {
                     listError += '<li>'+ item[0] +'</li>';
                });
                listError += '</ul>';

                text = listError;
            }

            var conf = {
                'text': text,
                'type': type
            };
            _.extend(this.configAlert, conf);

            //complete proccess
            if( resp.success !== undefined ) {
                if( resp.success ){
                    window.Misc.showAlertBox(this.configAlert);

                    if(resp.redirect){
                        window.Misc.redirect( app.AppRouter.navigate( Route.route('evento.edit',{evento: this.model.get('codigo_evento')}) ) );
                    }
                }else {
                    window.Misc.showAlertBox(this.configAlert);
                    return false;
                }
            }
        },

        /*
         * Add event
        */
        addEvent: function (e) {
            e.preventDefault();

            var data = window.Misc.formToJson( e.target );
            this.model.save( data, { wait: true });
        },

        /*
        * New organizer
        */
        onAddOrganizer: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalChannelCategory = new app.FormSampleWindow({
                model: this.organizer,
                parameters: {
                    template: _.template( ($('#form-modal-tpl').html() || '') ),
                    title: 'Agregar organizador'
                }
            });

            this.modalChannelCategory.render();
        },

        onDate: function (e) {
            e.preventDefault();

            var initDate = $(e.target).val();

            $('#fecha_fin_evento').daterangepicker({
                startDate: initDate,
                minDate: initDate,
                singleDatePicker: true,
                locale: {
                    format: 'YYYY-MM-DD'
                }
            });
        },

        // Render participants
        renderParticipants: function () {
            var _this = this;

            this.$gridSearchTable = this.$('#participants-event-search-table');
            this.gridSearchTable = this.$gridSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('evento.participante.index') ),
                    data: function( data ) {
                        data.codigo_evento = _this.model.get('codigo_evento');
                        data.correo_electronico = _this.$searchEmail.val();
                        data.identificacion_usuario = _this.$searchIdentification.val();
                    }
                },
                columns: [
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_electronico', name: 'correo_electronico' },
                    { data: 'identificacion_usuario', name: 'identificacion_usuario' },
                    { data: 'movil_usuario', name: 'movil_usuario' },
                    { data: 'asistencia_evento', name: 'asistencia_evento' }
                ],
                order: [
                    [ 0, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        className: 'text-capitalize',
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull( Route.route('usuario.show', {usuario: full.codigo_usuario})) + '" title="Ver usuario" style="color:#3FC1A5">' + full.nombre_usuario + '</a>';
                        }
                    },
                    {
                        targets: 4,
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {

                            if( full.asistencia_evento ) {
                                return '<a href="#" title="Marcar asisencia" class="btn btn-default btn-xs confirm-turn" data-turn="false" data-register="'+full.codigo_usuario_evento+'"> <i class="fa fa-toggle-on"></i></a>';
                            }else {
                                return '<a href="#" title="Desmarcar asistencia" class="btn btn-default btn-xs confirm-turn" data-turn="true" data-register="'+full.codigo_usuario_evento+'"> <i class="fa fa-toggle-off"></i></a>';
                            }
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        /**
        * confirm turn
        */
        onConfirm: function (e) {
            e.preventDefault();

            this.participantEventModel = new app.EventParticipantModel();
            this.listenToOnce( this.participantEventModel, 'request', this.loadSpinner );

            var data = {
                turn: $(e.currentTarget).attr('data-turn'),
                codigo_usuario_evento: $(e.currentTarget).attr('data-register')
            },
            _this = this;

            this.participantEventModel.save( data, {patch: true, wait:true,
                success: function (model, resp) {

                    // complete proccess
                    window.Misc.removeSpinner({
                        'wrap': _this.$el,
                        'direct': false
                    });

                    // response success or error
                    var text = resp.success ? resp.message : resp.errors,
                        type = resp.success ? 'success' : 'alert';

                    if( _.isObject(resp.errors) ){

                        var listError = '<ul>';

                        $.each(resp.errors, function(field, item) {
                            listError += '<li>'+ item[0] +'</li>';
                        });
                        listError += '</ul>';

                        text = listError;
                    }

                    var config = {
                        'text': text,
                        'type': type
                    };
                    _.extend( _this.configAlert, config );

                    //complete proccess
                    if( resp.success !== undefined ) {
                        if( resp.success ){
                            window.Misc.showAlertBox(_this.configAlert);
                            _this.gridSearchTable.ajax.reload( null, false );
                        }else{
                            window.Misc.showAlertBox(_this.configAlert);
                        }
                    }
                }
            });
        },

        search: function(e) {
            e.preventDefault();
            this.gridSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchEmail.val('');
            this.$searchIdentification.val('');

            this.gridSearchTable.ajax.reload();
        }
    });
})(jQuery, this, this.document);
