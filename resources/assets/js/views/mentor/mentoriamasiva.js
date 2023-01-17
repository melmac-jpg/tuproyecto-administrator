/**
* Class MentoriaMasivaView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MentoriaMasivaView = Backbone.View.extend({

        el: '#mentoria-masiva',
        template: _.template( ($('#projects-list-tpl').html() || '') ),
        templateConfirm: _.template( ($('#confirm-project-tpl').html() || '') ),
        templateConfirmExportData: _.template( ($('#confirm-export-data-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        templateItemEntity: _.template( ($('#item-entity-tpl').html() || '') ),
        templateMentorList : _.template( ($('#mentor-assignment-massive-list-tpl').html() || '') ),


        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .btn-export': 'export_report',
            'click .success': 'onModalConfirm',
            'click #delete-mentor': 'onDeleteMentor',

            'change .checkbox_select_entity': 'selectedEntity',
            'click #add_mentorships': 'addMentorships',
            'submit #form-user': 'selectedMentor',
            'click .close-button': 'removeEntity',
            // 'click #mentoria-masiva-lista': 'onViewMentoringList',
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );

            this.configAlert = {
                'wrapper': '#mentoring-wrapper',
                'closeTime': 4000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.entities = [];
            this.mentor = [];

            this.$listEvaluators = this.$('#list-mentor');



        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            // this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$projectsListTable = this.$('#projects-list-table');
            this.$mentoriaMasivaTable = this.$('#mentoria-masiva-table');
            this.$searchIdentificacion  = this.$('#numero_identificacion');
            this.$searchNombre  = this.$('#nombre_proyecto');
            this.$searchStageProyect  = this.$('#codigo_etapa_proyecto');
            this.$searchCategoryProyect  = this.$('#codigo_categoria_proyecto');
            this.$searchEntrepreneur  = this.$('#correo_electronico_emprendedor_filter_data');

            this.$searchState   = this.$('#codigo_estado');
            this.$formFilters   = this.$('#form-projects-filter');


            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {
            console.log('reference s');

            var _this = this;
            this.projectsListTable = this.$projectsListTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                //serverSide: true,
                // orderable: false,
                // searching: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('mentorias.masivas.index') ),
                    // data: function( data ) {
                    //     console.log(data);
                    //     data.identificacion_usuario   = _this.$searchIdentificacion.val();
                    //     data.nombre_usuario   = _this.$searchNombre.val();
                    //     data.codigo_etapa_proyecto  = _this.$searchStageProyect.val();
                    //     data.codigo_categoria_proyecto  = _this.$searchCategoryProyect.val();
                    //     data.correo_electronico_emprendedor = _this.$searchEntrepreneur.val();
                    // },
                },
                columns: [
                    { data: 'identificacion_usuario', name: 'identificacion_usuario' },
                    { data: 'nombre_usuario', name: 'nombre_usuario' },
                    { data: 'nombre_founder', name: 'nombre_founder' },
                    { data: 'nombre_etapa_proyecto', name: 'nombre_etapa_proyecto' },
                    { data: 'nombre_categoria_proyecto', name: 'nombre_categoria_proyecto' }
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        width: '8%',
                    },
                    {
                        targets: 1,
                        render: function ( data, type, full, row ) {
                            return '<a href="' + window.Misc.urlFull( Route.route('entidad.show', {entidad: full.nickname_usuario})) + '" title="Ver proyecto">'+full.nombre_usuario+'</a>';
                        }
                    },
                    {
                        targets: 5,
                        width: '10%',
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            var number_row = row.row;
                            // console.log('Full', number_row)
                            return _this.templateButtonsAction( {full: full, row: row} )
                        }
                    }
                ]
            });

        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$gridSearchTable );
        },

        search: function(e) {
            e.preventDefault();
            this.projectsListTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();
            this.$searchIdentificacion.val('');
            this.$searchNombre.val('');
            this.$searchEntrepreneur.val('');
            this.$searchStageProyect.select2('val', '');
            this.$searchCategoryProyect.select2('val', '');

            this.projectsListTable.ajax.reload();
        },

        export_report: function(e) {
            e.preventDefault();
            window.Misc.setSpinner( '.well' );

            var _this = this;

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirmExportData(),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        // console.log('on confirm');
                        $.ajax({
                          //  data: data,
                            url: window.Misc.urlFull( Route.route('entidad.reporte.index')),
                            type: 'get',
                            success: function (data, textStatus, jqXHR ) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': '.well',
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

                            },
                            error: function ( XMLHttpRequest, textStatus, errorThrown ) {

                                const text = 'Contacte con el administrador';
                                const type = 'alert';

                                var config = {
                                    'text': text,
                                    'type': type
                                };

                                _.extend( _this.configAlert, config );

                                window.Misc.showAlertBox( _this.configAlert );
                            }

                        });
                    }
                }
            });

            this.acceptConfirm.render();
        },

        // Modal confirm
        onModalConfirm: function (e) {
            e.preventDefault();
            this.projectModel = new app.ProjectModel();
            this.listenToOnce( this.projectModel, 'request', this.loadSpinner );

            var _this = this,
                action = $(e.currentTarget).attr('data-action'),
                project_name = $(e.currentTarget).attr('data-name'),
                data = {
                    'codigo_usuario': $(e.currentTarget).attr('data-id'),
                    'state': $(e.currentTarget).attr('data-state') == window._tp.getState['active'] ? window._tp.getState['inactive'] : window._tp.getState['active'],
                    'change_state': true
                };

            if( this.acceptConfirm instanceof Backbone.View ) {
                this.acceptConfirm.stopListening();
                this.acceptConfirm.undelegateEvents();
            }

            this.acceptConfirm = new app.ConfirmWindow({
                parameters: {
                    template: this.templateConfirm({
                        action : action,
                        project_name: project_name
                    }),
                    titleConfirm: "Confirmación",
                    onConfirm: function () {
                        _this.projectModel.save(data, {wait: true, patch: true,
                            success: function (model, resp) {
                                // complete proccess
                                window.Misc.removeSpinner({
                                    'wrap': _this.$el,
                                    'direct': false
                                });

                                // response success or error
                                var type = resp.success ? 'success' : 'alert',
                                    text = resp.success ?
                                        (resp.message !== undefined ? resp.message : '...')
                                        : resp.errors;

                                if( _.isObject( resp.errors ) ){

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
                                }
                                confCrop =  $.extend({}, _this.configAlert, config);

                                //complete proccess
                                if( resp.success !== undefined ){
                                    if( resp.success ){
                                        window.Misc.showAlertBox( confCrop );
                                        _this.projectsListTable.ajax.reload( null, false );
                                    }else{
                                        window.Misc.showAlertBox( confCrop );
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
         * vista de mentorias masivas creadas
         * 
         */
        // onViewMentoringList: function () {
        //     e.preventDefault();
        //     console.log('mentoria massive');

        //     var _this = this;
        // },

        /**
         *  Quitar mentor de la vista
         * @param {target event} e
         * @returns {void}
         */
        onDeleteMentor: function (e){
            e.preventDefault();

            this.$listEvaluators.slideUp();

            this.$listEvaluators.html('');

            delete this.entities.codigo_tipo_asesoria;
            delete this.entities.codigo_usuario_mentor;

            return;
        },

        /**
         * Controlador de eventos que se ejecuta cuando un elemento de la
         * lista es seleccionado o deseleccionado
         * @param {Event} e
         * @returns {void}
         */
        selectedEntity: function (e){
            e.preventDefault();

            var value = e.currentTarget.value;
            var entity = JSON.parse(value);
            var row = entity.row = e.currentTarget.id

            if (e.currentTarget.checked) {
                this.entities.push(entity);
            } else {
                this.entities = this.entities.filter(function(element){
                    return element.row != row;
                })

            }

             console.log(this.entities);

            // actualiza el elemento HTML con la plantilla
            this.$('.item-entity').html( this.templateItemEntity( this.entities ) );

        },

        /**
         * permite remover entidad desde la lista 
         * de entidades seleccionadas
         *
         * @param {Event target} e
         */
        removeEntity: function (e) {
            e.preventDefault();

            var row = e.currentTarget.id

            console.log('asdf', e.currentTarget, row);

            this.entities = this.entities.filter(function(element){
                return element.row != row;
            })

            //para deseleccionar elemento del check de la tabla
            document.getElementById(row).checked = false;

            // actualiza el elemento HTML con la plantilla
            this.$('.item-entity').html( this.templateItemEntity( this.entities ) );
            //this.projectsListTable.ajax.reload( null, false );
            console.log(this.entities);
        },

        /**
         * agrega mentoria masiva
         * @param {event target} e
         * @returns respuesta del servidor
         */
        addMentorships: function(e){
            e.preventDefault();
            _this = this;
            console.log(this.entities.length , this.mentor.length);

            if (this.entities.length < 1 || this.mentor.length < 1) return;

            var data = {
                data: this.entities,
                mentor : this.mentor
            }

            $.post(document.url + Route.route('mentorias.masivas.store'), data, function(resp) {
                // window.Misc.setSpinner( this.$el );

                 // console.log('mentorin ', _this.mentoringSessionModel)
                 /*_this.mentoringSessionModel.set({
                         hour: fieldDurationHourMentoring,
                         minutes: fieldDurationMinutesMentoring,
                     })*/
                  console.log(resp);
                //  const text = resp.success ? resp.message : resp.errors;
                //  const type = resp.success ? 'success' : 'alert';

                //  var config = {
                //      'text': text,
                //      'type': type
                //  };

                //  _.extend( _this.configAlert, config );

                //  window.Misc.showAlertBox( _this.configAlert );

            }).success (function (data, textStatus, jqXHR ) {
                const text = data.success ? data.message : data.errors;
                const type = data.success ? 'success' : 'alert';
                console.log('success');

                var config = {
                    'text': text,
                    'type': type
                };

                _.extend( _this.configAlert, config );

                window.Misc.showAlertBox( _this.configAlert );

                //recargar datatable para limpiar checkbox
                _this.projectsListTable.ajax.reload();

                //limpiar array de entidades
                _this.entities = [];

                // actualiza el elemento HTML con la plantilla
                _this.$('.item-entity').html( '' );


            }).error (function ( XMLHttpRequest, textStatus, errorThrown ) {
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

        /**
         * renderiza evaluador seleccionado
         * @param {event target} e
         * @returns void
         */
        selectedMentor: function (e) {
            e.preventDefault();
            var data =  window.Misc.formToJson(e.currentTarget);

            this.$listEvaluators.slideUp();

            this.$listEvaluators.html('');

            _this = this;

            $.get(document.url + Route.route('mentorias.getMentor') , data, function (resp) {

            }).success (function (response, textStatus, jqXHR ) {
                const text = response.success ? response.message : response.errors;
                const type = response.success ? 'success' : 'alert';
                console.log('response', response);

                _this.$listEvaluators.slideDown("slow").append( _this.templateMentorList(response) );

                // _.extend( _this.entities, {codigo_usuario_mentor: response.codigo_usuario} );
                // _.extend( _this.entities, {codigo_tipo_asesoria: data.codigo_tipo_asesoria} );
                // _this.entities.push({codigo_usuario_mentor: response.codigo_usuario})
                var dat = {
                    codigo_usuario_mentor: response.codigo_usuario,
                    correo_electronico: response.correo_electronico,
                    codigo_tipo_asesoria: data.codigo_tipo_asesoria
                }
                _this.mentor.push(dat);
                console.log(_this.mentor);

            }).error (function ( XMLHttpRequest, textStatus, errorThrown ) {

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



    });

})(jQuery, this, this.document);
