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

        events: {
            'click #crear-sesiones' : 'onCreateSession',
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
            this.$mentoria_masiva = this.$('#mentoria_masiva').val();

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

        },

        onCreateSession: function (e) {
            console.log(e.target);

            this.$form_create_session.html( this.templateCreateMentoring );
            //deshabilitar boton
            // $( "#crear-sesiones" ).prop( "disabled", true );

        },

        /**
         * modal para creación de sesiones
         * @param {event target} e 
         */
        onModalCreateSesion: function (e) {
            e.preventDefault();
            // this.projectModel = new app.ProjectModel();
            // this.listenToOnce( this.projectModel, 'request', this.loadSpinner );

            // var _this = this,
                // action = $(e.currentTarget).attr('data-action'),
                // project_name = $(e.currentTarget).attr('data-name'),
                // data = {
                //     'codigo_usuario': $(e.currentTarget).attr('data-id'),
                //     'state': $(e.currentTarget).attr('data-state') == window._tp.getState['active'] ? window._tp.getState['inactive'] : window._tp.getState['active'],
                //     'change_state': true
                // };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateCreateMentoring(),
                    titleConfirm: "Creación de sesión",
                    onConfirm: function () {
                        // _this.projectModel.save(data, {wait: true, patch: true,
                        //     success: function (model, resp) {
                        //         // complete proccess
                        //         window.Misc.removeSpinner({
                        //             'wrap': _this.$el,
                        //             'direct': false
                        //         });

                        //         // response success or error
                        //         var type = resp.success ? 'success' : 'alert',
                        //             text = resp.success ?
                        //                 (resp.message !== undefined ? resp.message : '...')
                        //                 : resp.errors;

                        //         if( _.isObject( resp.errors ) ){

                        //             var listError = '<ul>';

                        //             $.each(resp.errors, function(field, item) {
                        //                     listError += '<li>'+ item[0] +'</li>';
                        //             });
                        //             listError += '</ul>';

                        //             text = listError;
                        //         }

                        //         var config = {
                        //             'text': text,
                        //             'type': type
                        //         }
                        //         confCrop =  $.extend({}, _this.configAlert, config);

                        //         //complete proccess
                        //         if( resp.success !== undefined ){
                        //             if( resp.success ){
                        //                 window.Misc.showAlertBox( confCrop );
                        //                 _this.projectsListTable.ajax.reload( null, false );
                        //             }else{
                        //                 window.Misc.showAlertBox( confCrop );
                        //             }
                        //         }
                        //     }
                        // });
                    }
                }
            });

            this.acceptConfirm.render();

            this.onDatepicker();

            //carga de ciudades
            this.onCiudad();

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
         * 
         * @param {*} e 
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

    });

})(jQuery, this, this.document);
