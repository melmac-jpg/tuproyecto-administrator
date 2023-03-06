/**
 * Class AsigmentMentor extends of Backbone View
 * @author TuProyecto || Desarrollador : @AyrielNoriega
 * @link http://TuProyecto.com
 */


//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AsigmentMentorView = Backbone.View.extend({
        el: '#convocatoria-asignacion-mentor',
        template: _.template( ($('#program-detail-tpl').html() || '') ),
        templateAldea: _.template( ($('#program-participants-tpl').html() || '') ),
        templateAldeaEmpodera: _.template( ($('#program-participants-empodera-tpl').html() || '') ),
        templateConfirm: _.template( ($('#turn-confirm-tpl').html() || '') ),
        templateMentorList : _.template( ($('#mentor-assignment-massive-list-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        templateConfirmAction: _.template($("#confirm-mentoring-tpl").html( ) || ""),
        events: {
            // 'click .btn-search': 'search',
            'submit #form-user': 'selectedMentor',
            'click .delete_mentor': 'onDeleteMentor'
        },
        parameters: {
            //
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');
            // extends parameters
            // if(!_.isUndefined(opts) && _.isObject(opts.parameters))
            //     this.parameters = $.extend({}, this.parameters, opts.parameters);

            //Init Attribute

            // var _this = this;
            // this.render = _.wrap(this.render, function(render) {

            //     _this.trigger('beforeRender');

            //     render();

            //     _this.trigger('afterRender');

            //     return _this;
            // });

            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.$listEvaluators = this.$('#list-mentor');

            this.mentor = [];

            this.$assignmentListTable = this.$('#assignment-list-table');

            // Events Listener
            // this.listenTo( this.model, 'change', this.render );
            // this.listenTo( this.model, 'sync', this.responseServer );

            // Events Listener custome
            // this.on( 'beforeRender', this.beforeRender );
            // this.on( 'afterRender', this.afterRender );

        },

        /*
        * Render View Element
        */
        render: function() {

            this.renderAssignments();
            // var attributes = this.model.toJSON();
            // attributes.dataFilter = this.parameters['dataFilter'];
            // this.$el.html( this.template(attributes) );

            // if (this.model.get('codigo_orientacion_convocatoria') == window._tp.orientationProgram['user']) {
            //     switch(this.model.get('codigo_convocatoria')) {
            //         case window._tp.getProgram['register']:
            //             this.$('#grid-container').html( this.templateProgramRegister( this.model.toJSON()) );
            //             this.$searchordenCity = this.$('#city');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenEntrepreneurship = this.$('#emprendimiento');
            //             this.renderProgramRegister();
            //             break;

            //         case window._tp.getProgram['specialized_service_advisors']:
            //             this.$('#grid-container').html( this.templateSpecializedService( this.model.toJSON()) );
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenCity = this.$('#city');
            //             this.renderSpecializedService();
            //             break;

            //         case window._tp.getProgram['reg_mentores_provedores']:
            //             this.$('#grid-container').html( this.templateProgramMentoresProvedoresUser( this.model.toJSON()) );
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenCity = this.$('#city');
            //             this.renderProgramMentoresProvedores();
            //             break;

            //         // Program Courses

            //         case window._tp.getProgram['courses_propace']:
            //             this.$('#grid-container').html( this.templateCoursesPropace( this.model.toJSON()) );
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenCity = this.$('#city');
            //             this.renderProgramCoursePropace();
            //         break;

            //         case window._tp.getProgram['courses_propace_two']:
            //             this.$('#grid-container').html( this.templateCoursesPropace( this.model.toJSON()) );
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenCity = this.$('#city');
            //             this.renderProgramCoursePropace();
            //         break;

            //         case window._tp.getProgram['program_apps_co']:
            //             this.$('#grid-container').html( this.templateProgramAppsCo( this.model.toJSON()) );
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenCity = this.$('#city');
            //             this.renderProgramAppsCO();
            //         break;

            //         default:
            //             this.$('#grid-container').html( this.templateProgramUser( this.model.toJSON()) );
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenCity = this.$('#city');
            //             this.renderProgramUser();
            //             break;
            //     }
            // }else {
            //     switch(this.model.get('codigo_convocatoria')) {
            //         case window._tp.getProgram['invitation_entrepreneurs']:
            //             this.$('#grid-container').html( this.templateAldea( this.model.toJSON()) );
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenEntrepreneurship = this.$('#emprendimiento');
            //             this.$searchordenNotified = this.$('#visualizacion');
            //             this.$searchordenSortby = this.$('#sortby');
            //             this.$searchordenScoring = this.$('#scoring');
            //             this.$searchordenSortby_2 = this.$('#sortby_2');
            //             this.$searchordenScoring_2 = this.$('#scoring_2');
            //             this.renderAldea();
            //             break;
            //         case window._tp.getProgram['empodera']:
            //             this.$('#grid-container').html( this.templateAldeaEmpodera( this.model.toJSON()) );
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenEntrepreneurship = this.$('#emprendimiento');
            //             this.$searchordenNotified = this.$('#visualizacion');
            //             this.$searchordenSortby = this.$('#sortby');
            //             this.$searchordenScoring = this.$('#scoring');
            //             this.$searchordenSortby_2 = this.$('#sortby_2');
            //             this.$searchordenScoring_2 = this.$('#scoring_2');
            //             this.renderAldeaEmpodera();
            //             break;

            //         case window._tp.getProgram['empodera__2020']:
            //             this.$('#grid-container').html( this.templateProgramEmpodera2020( this.model.toJSON()) );
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenEntrepreneurship = this.$('#emprendimiento');
            //             this.$searchordenCity = this.$('#city');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenState = this.$('#state');
            //             this.renderEmpodera2020();
            //         break;
            //         case window._tp.getProgram['reg_entidades_provedores']:
            //             this.$('#grid-container').html( this.templateProgramEntidadProvedoresUser( this.model.toJSON()) );
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenEntrepreneurship = this.$('#emprendimiento');
            //             this.$searchordenCity = this.$('#city');
            //             this.renderProgramEntidadesProvedores();
            //             break;
            //         case window._tp.getProgram['aldea__20']:
            //             this.$('#grid-container').html( this.templateProgramAldea20( this.model.toJSON()) );
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenEntrepreneurship = this.$('#emprendimiento');
            //             this.$searchordenNotified = this.$('#visualizacion');
            //             this.$searchordenSortby = this.$('#sortby');
            //             this.$searchordenScoring = this.$('#scoring');
            //             this.$searchordenSortby_2 = this.$('#sortby_2');
            //             this.$searchordenScoring_2 = this.$('#scoring_2');
            //             this.renderAldea20();
            //             break;
            //         case window._tp.getProgram['terpel__20']:
            //             this.$('#grid-container').html( this.templateTerpel20( this.model.toJSON()) );
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenEntrepreneurship = this.$('#emprendimiento');
            //             this.$searchordenCity = this.$('#city');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.renderProgramTerpel20();
            //         break;
            //         case window._tp.getProgram['ruta_emprendimiento']:
            //             this.$('#grid-container').html( this.templateProgramEntity( this.model.toJSON()) );
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenEntrepreneurship = this.$('#emprendimiento');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.renderProgramEntityRutan();
            //             break;
            //         default:
            //             this.$('#grid-container').html( this.templateProgramEntity( this.model.toJSON()) );
            //             this.$searchordenNumber = this.$('#number_register');
            //             this.$searchordenEmail = this.$('#email');
            //             this.$searchordenEntrepreneurship = this.$('#emprendimiento');
            //             this.$searchordenPhase = this.$('#phase');
            //             this.renderProgramEntity();
            //             break;
            //     }
            // }

            // this.onRenderModal();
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

            // this.ready();
        },

        /**
         * fires libraries js
         */
        ready: function () {

            // var _this = this;

            // // reload plugins
            // if(typeof window.initComponent.select2Trigger == 'function' )
            //     window.initComponent.select2Trigger();

            // if( typeof(window.initComponent.datepickerTrigger) == 'function')
            //     window.initComponent.datepickerTrigger();
        },

        /**
         * Asignar mentor y crear proceso de mentoria
         * @param {event target} e
         * @returns void
         */
        selectedMentor: function (e) {
            e.preventDefault();
            var data =  window.Misc.formToJson(e.currentTarget);
            $.extend( data, this.parameters);

            //si no hay correo seleccionado no continua
            if (data.correo_electronico.length == 0) return;

            //deshabilitamos boton para no recibir mas solicitudes hasta que se complete
            $('#add_mentor').prop( "disabled",  true );

            this.$listEvaluators.slideUp();

            this.$listEvaluators.html('');

            _this = this;
            $.post(document.url + Route.route('convocatoria.storementoria') , data, function (resp) {

            }).success (function (response, textStatus, jqXHR ) {
                const text = response.success ? response.message : response.errors;
                const type = response.success ? 'success' : 'alert';

                _this.$listEvaluators.slideDown("slow").append( _this.templateMentorList(response) );

                var dat = {
                    codigo_usuario_mentor: response.codigo_usuario,
                    correo_electronico: response.correo_electronico,
                    codigo_tipo_asesoria: data.codigo_tipo_asesoria
                }
                _this.mentor = [];
                _this.mentor.push(dat);

                $('#add_mentor').prop( "disabled",  false );
                e.currentTarget.reset();
                var config = {
                    'text': text,
                    'type': type
                };

                _.extend( _this.configAlert, config );

                window.Misc.showAlertBox( _this.configAlert );

                _this.assignmentListTable.ajax.reload();
            }).error (function ( XMLHttpRequest, textStatus, errorThrown ) {
                $('#add_mentor').prop( "disabled",  false );

                const text = 'Contacte con el administrador';
                const type = 'alert';

                var config = {
                    'text': text,
                    'type': type
                };

                _.extend( _this.configAlert, config );

                window.Misc.showAlertBox( _this.configAlert );
            });


            return;
        },


        /**
         * render program entity
         */
        renderAssignments: function (data) {
            console.log('render asig');
            var _this = this;
            this.assignmentListTable = this.$assignmentListTable.DataTable({
                dom: "<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.getAssignments') ),
                    data: function( data ) {
                        data.codigo_convocatoria = _this.parameters.codigo_convocatoria;
                        data.nickname_usuario = _this.parameters.nickname_usuario;
                    }
                },
                columns: [
                    { data: 'codigo_asesoria', name: 'codigo_asesoria' },
                    { data: 'nombre_fase', name: 'nombre_fase' },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '10%'
                    },
                    {
                        targets: 2,
                        orderable: true,
                        render: function ( data, type, full, row ) {
                            console.log(full, row); 

                            return full.nombre_mentor + ' <br>' + full.correo_mentor;
                        }
                    },
                    {
                        targets: 3,
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full, row: row} );
                        }
                    },
                ]
            });
        },

        /**
         * Load spinner on the request
         */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        /**
         * response of the server
         */
        // responseServer: function ( model, resp, opts ) {

        //     window.Misc.removeSpinner({
        //         'wrap': this.$gridSearchTable,
        //         'direct': true
        //     });
        // },

        /**
         * confirm turn
         */
        onRenderModal: function (e) {
           console.log('estoy rendermodal');
            // e.preventDefault();

            var _this = this;

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                // el: '#modal-form-search',
                parameters: {
                    template: this.templateConfirm() ,
                    titleConfirm: "Confirmación",
                    onConfirm: function () {

                        $.ajax({
                            url: window.Misc.urlFull(Route.route(route)),
                            type: 'POST',
                            data: data,
                            // beforeSend: function() {
                            //     var config = {
                            //         'text': 'Espere mientras se cargan los datos...',
                            //         'type': 'info'
                            //     };

                            //     _.extend( _this.configAlert, config );

                            //     window.Misc.showAlertBox( _this.configAlert );
                            //     window.Misc.setSpinner( $('#form-development-sessions') );
                            // }
                        })
                        .success (function (data, textStatus, jqXHR ) {

                            window.Misc.removeSpinner({
                                'wrap': $('#form-development-sessions'),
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

                            //limpiamos formulario
                            document.getElementById(target.id).reset();

                            // recargamos tabla de sesiones
                            _this.sesionUnicaTabla.ajax.reload();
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

        
        onDeleteMentor: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                id = $(e.currentTarget).data('id');
            var data = {
                id,
            }

            _this = this;
            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirmAction({
                        action: 'eliminar',
                        nombre_mentor: $(e.currentTarget).attr('data-name')
                    }),
                    titleConfirm: "Eliminar mentor",
                    onConfirm: function () {
                        $.post(document.url + Route.route('convocatoria.deleteMentor') , data, function (resp) {
                        }).success (function (response, textStatus, jqXHR ) {
                            const text = response.success ? response.message : response.errors;
                            const type = response.success ? 'success' : 'alert';
            
                            // _this.$listEvaluators.slideDown("slow").append( _this.templateMentorList(response) );
            
                            // var dat = {
                            //     codigo_usuario_mentor: response.codigo_usuario,
                            //     correo_electronico: response.correo_electronico,
                            //     codigo_tipo_asesoria: data.codigo_tipo_asesoria
                            // }
                            // _this.mentor = [];
                            // _this.mentor.push(dat);
            
                            // $('#add_mentor').prop( "disabled",  false );
                            // e.currentTarget.reset();
                            var config = {
                                'text': text,
                                'type': type
                            };
            
                            _.extend( _this.configAlert, config );
            
                            window.Misc.showAlertBox( _this.configAlert );
            
                            _this.assignmentListTable.ajax.reload();
                        }).error (function ( XMLHttpRequest, textStatus, errorThrown ) {
                            // $('#add_mentor').prop( "disabled",  false );
            
                            const text = 'Contacte con el administrador';
                            const type = 'alert';
            
                            var config = {
                                'text': text,
                                'type': type
                            };
            
                            _.extend( _this.configAlert, config );
            
                            window.Misc.showAlertBox( _this.configAlert );
                        });

                        // window.Misc.showAlertBox({
                        //     text: resp.message !== undefined ? resp.message : '...',
                        //     type: 'success'
                        // });

                        // window.Misc.removeSpinner({
                        //     'wrap': _this.$el.parents(),
                        //     'direct': false
                        // });

                    }
                }
            });

            this.acceptConfirm.render();
        }

    });

})(jQuery, this, this.document);
