/**
* Class MentoriaMasivaShowView extends of Backbone View
* @author TuProyecto || Desarrollador : @ayn
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MentoriaMasivaShowView = Backbone.View.extend({

        el: '#mentoria-masiva-show',
        templateCreateMentoring: _.template( ($('#create-request-mentoring-tpl').html() || '') ),
        templateConfirmCreateSessions: _.template( ($('#confirm-create-sessions-tpl').html() || '') ),

        events: {
            'submit #form-create-calendar-event' : 'onCreateSession',
        },

        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            //configuración de alerta
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 15000,
                'speedOpen': 500,
                'speedClose': 500
            };

        },

        /*
         * Render View Element
         */
        render: function() {
            // Initialize attributes
            this.$mentoriaMasivaShowTable = this.$('#mentoria-masiva-show-table');
            this.$sesionMasivaTabla = this.$('#sesion-masiva-tabla');
            this.$mentoria_masiva = this.$('#mentoria_masiva').val();
            this.$count_asesorias = this.$('#count_asesorias').val();

            this.$form_create_session = this.$('#form-create-session');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.mentoriaMasivaShowTable = this.$mentoriaMasivaShowTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                //serverSide: true,
                // orderable: false,
                // searching: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('mentorias.masivas.show.table', {mentor: _this.$mentoria_masiva}) ),
                    // data: function( data ) {
                    //     data.identificacion_usuario   = _this.$searchIdentificacion.val();
                    //     data.nombre_usuario   = _this.$searchNombre.val();
                    //     data.codigo_etapa_proyecto  = _this.$searchStageProyect.val();
                    //     data.codigo_categoria_proyecto  = _this.$searchCategoryProyect.val();
                    // },
                },
                columns: [
                    { data: 'codigo_asesoria', name: 'codigo_asesoria' },
                    { data: 'nombre_entidad', name: 'nombre_entidad' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'correo_usuario', name: 'correo_usuario' },
                    { data: 'fecha_asesoria', name: 'fecha_asesoria' },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '15%',
                        // render: function ( data, type, full, row ) {
                        //             console.log(full);
                        //             return '<a href="' + window.Misc.urlFull( Route.route('mentorias.masivas.show', {mentoria: full.codigo_mentoria_masiva})) + '" title="Ver mentorías">'+full.codigo_mentoria_masiva+'</a>';
                        //         }
                    },
                    {
                        targets: 4,
                        render: function ( data, type, full, row ) {
                            return moment(full.fecha_asesoria).format('LL');
                        }
                    },
                    {
                        targets: [0, 1, 2, 3, 4],
                        className: 'text-center',
                    }
                ]
            });

            //cargamos formulario creación de sesiones
            this.$form_create_session.html( this.templateCreateMentoring );

            //cargamos datepicker para campo fecha
            this.onDatepicker();

            this.sesionMasivaTabla = this.$sesionMasivaTabla.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('mentorias.sesiones.table', {mentoriamasiva: _this.$mentoria_masiva}) ),
                    // data: function( data ) {
                    //     data.identificacion_usuario   = _this.$searchIdentificacion.val();
                    // },
                },
                columns: [
                    { data: 'codigo_sesion_masiva', name: 'codigo_sesion_masiva' },
                    { data: 'creacion_sesion_masiva', name: 'creacion_sesion_masiva' },
                    { data: 'codigo_mentoria', name: 'codigo_mentoria' },
                    { data: 'nombre_tema_principal_evento', name: 'nombre_tema_principal_evento' },
                    { data: 'nombre_evento', name: 'nombre_evento' },
                    { data: 'descripcion_evento', name: 'descripcion_evento' },
                ],
                // order: [
                //     [ 0, 'desc' ]
                // ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '8%',
                        render: function ( data, type, full, row ) {
                                    return '<a href="' + window.Misc.urlFull( Route.route('mentorias.masivas.show', {mentoria: full.codigo_sesion_masiva})) + '" title="Ver mentorías">'+full.codigo_sesion_masiva+'</a>';
                                }
                    },
                    {
                        targets: 1,
                        render: function ( data, type, full, row ) {
                            return moment(full.created_at).format('LL');
                        }
                    },
                    {
                        targets: [0, 1, 2, 3, 4, 5],
                        className: 'text-center',
                    }
                ]
            });
        },


        /**
         * permite formatear campo para datetimepicker
         */
        onDatepicker: function () {

            //capturar elementos
            var start_event = $('.datetimepicker_start_event');
            var end_event = $('.datetimepicker_end_event');


            start_event.datetimepicker({
                minDate: new Date(),
                format: 'YYYY-MM-DD HH:mm a',

            });
            end_event.datetimepicker({
                useCurrent: false,
                minDate: new Date(),
                format: 'YYYY-MM-DD HH:mm a',
            });

            //se establece configuración Linked Pickers: https://getdatepicker.com/4/#linked-pickers
            start_event.on("dp.change", function (e) {
                end_event.data("DateTimePicker").minDate(e.date);
            });
            end_event.on("dp.change", function (e) {
                start_event.data("DateTimePicker").maxDate(e.date);
            });
        },

        /**
         * para cargar ciudades en el formulario
         * @return void
         */
        onCiudad: function (e) {
            console.log('ciudad');

            var _this = this;

            $.ajax({
                url: window.Misc.urlFull(Route.route('ciudades.index')),
                type: 'GET',
                // data: { email: userSearch, role: role },
                // beforeSend: function() {
                //     _this.$inputName.val('');
                //     window.Misc.setSpinner( _this.$wraperConten );
                // }
            })
            .success (function (data, textStatus, jqXHR ) {
                console.log('success', data[0] );

                const text = data.success ? data.message : data.errors;
                const type = data.success ? 'success' : 'alert';

                _.each(data, function(ciudad) {

                    $('#codigo_ciudad').append(function(){
                        return '<option value="'+ ciudad.id +'">'+ ciudad.text +'</option>'
                    });
                }, this);

            })
            .error (function ( XMLHttpRequest, textStatus, errorThrown ) {
                console.log('error');
                const text = 'Contacte con el administrador';
                const type = 'alert';

                var config = {
                    'text': text,
                    'type': type
                };

                _.extend( _this.configAlert, config );

                window.Misc.showAlertBox( _this.configAlert );
            });
        },

        // Modal confirm
        onCreateSession: function (e) {
            e.preventDefault();
            var data = window.Misc.formToJson( e.target );
            _.extend(data, {codigo_mentoria_masiva: this.$mentoria_masiva});

            var _this = this;

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirmCreateSessions({
                        count_asesorias: _this.$count_asesorias
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {

                        $.ajax({
                            url: window.Misc.urlFull(Route.route('mentorias.sesiones.store')),
                            type: 'POST',
                            data: data,
                            beforeSend: function() {
                                // _this.$inputName.val('');
                                window.Misc.setSpinner( $('#form-create-calendar-event') );
                            }
                        })
                        .success (function (data, textStatus, jqXHR ) {

                            window.Misc.removeSpinner({
                                'wrap': $('#form-create-calendar-event'),
                                'direct': false
                            });
            
                            const text = data.success ? data.message : data.errors;
                            const type = data.success ? 'success' : 'alert';
            
                            var config = {
                                'text': text,
                                'type': type
                            };
            
                            _.extend( _this.configAlert, config );
            
                            window.Misc.showAlertBox( _this.configAlert );

                            //se limpia formulario de creacion de sesiones
                            e.target.reset();

                            // recargamos datal de sesionesf masivas
                            _this.sesionMasivaTabla.ajax.reload();
                        })
                        .error (function ( XMLHttpRequest, textStatus, errorThrown ) {
                            const text = 'Contacte con el administrador';
                            const type = 'alert';
            
                            var config = {
                                'text': text,
                                'type': type
                            };
            
                            _.extend( _this.configAlert, config );
            
                            window.Misc.showAlertBox( _this.configAlert );
                        });

                    }
                }
            });

            this.acceptConfirm.render();

        },

    });

})(jQuery, this, this.document);
