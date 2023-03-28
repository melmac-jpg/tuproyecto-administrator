/**
 * Class AsigmentMentor extends of Backbone View
 * @author TuProyecto || Desarrollador : @AyrielNoriega
 * @link http://TuProyecto.com
 */


//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AsigmentVoucherView = Backbone.View.extend({
        el: '#convocatoria-asignacion-voucher',
        templateConfirm: _.template( ($('#turn-confirm-tpl').html() || '') ),
        templateMentorList : _.template( ($('#mentor-assignment-massive-list-tpl').html() || '') ),
        templateButtonsAction: _.template( ($('#buttons-action-tpl').html() || '') ),
        templateButtonsSelectSession: _.template( ($('#buttons-select-session-tpl').html() || '') ),
        templateConfirmAction: _.template($("#confirm-mentoring-tpl").html( ) || ""),
        templateQuestionVoucher: _.template($("#section-question-voucher-tpl").html( ) || ""),
        events: {
            'submit #form-assignment-voucher': 'assignmentvoucher',
            // 'click .delete_mentor': 'onDeleteMentor',
            'click .select_session': 'onSelectSession',

        },
        parameters: {
            //
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            console.log('inicializad');
            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            this.$listEvaluators = this.$('#list-mentor');

            this.mentor = [];

            this.$assignmentVoucherListTable = this.$('#assignmentvoucher-list-table');
            this.$mentoringsVouchersTable = this.$('#mentorings-vouchers-table');

            //numero de sesion de mentoria
            this.$sessionmentoria = 0;

        },

        /*
        * Render View Element
        */
        render: function() {
            console.log('renderiza');
            this.renderAssignments();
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

            //
        },

        /**
         * Asignar mentor y crear proceso de mentoria
         * @param {event target} e
         * @returns void
         */
        assignmentvoucher: function (e) {
            e.preventDefault();
            e.stopImmediatePropagation();
            var data =  window.Misc.formToJson(e.currentTarget);

            $.extend( data, this.parameters);

            console.log(data);

            if (!data.hasOwnProperty('codigo_categoria_producto')) {
                data.codigo_categoria_producto = null;
            }
            console.log(data);
            //deshabilitamos boton para no recibir mas solicitudes hasta que se complete
            // $('#add_mentor').prop( "disabled",  true );

            // this.$listEvaluators.slideUp();

            // this.$listEvaluators.html('');

            _this = this;

            $.ajax({
                url: window.Misc.urlFull(Route.route('convocatoria.fase.voucher.update')),
                type: 'PUT',
                data: data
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

                _this.assignmentVoucherListTable.ajax.reload();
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


            return;
        },


        /**
         * render program entity
         */
        renderAssignments: function (data) {
            console.log('render data');
            var _this = this;
            this.assignmentVoucherListTable = this.$assignmentVoucherListTable.DataTable({
                dom: "<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                scrollY: '400px',
                scrollCollapse: true,
                paging: false,
                processing: true,
                serverSide: false,
                language: window.Misc.dataTableES(),
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.fase.voucher.index') ),
                    // data: function( data ) {
                    //     data.codigo_convocatoria = _this.parameters.codigo_convocatoria;
                    //     data.nickname_usuario = _this.parameters.nickname_usuario;
                    // }
                },
                columns: [
                    { data: 'codigo_categoria_producto', name: 'codigo_categoria_producto' },
                    { data: 'nombre_categoria_producto', name: 'nombre_categoria_producto' },
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    // {
                    //     targets: 0,
                    //     width: '10%'
                    // },
                    // {
                    //     targets: 2,
                    //     orderable: true,
                    //     render: function ( data, type, full, row ) {
                    //         return full.nombre_mentor + ' <br>' + full.correo_mentor;
                    //     }
                    // },
                    // {
                    //     targets: 3,
                    //     orderable: true,
                    //     render: function ( data, type, full, row ) {
                    //         return window._tp.getStateName[full.codigo_estado];
                    //     }
                    // },
                    {
                        targets: 0,
                        // orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            return _this.templateButtonsAction( {full: full, row: row} );
                        }
                    },
                ]
            });

            this.mentoringsVouchersTable = this.$mentoringsVouchersTable.DataTable({
                dom: "<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>", 
                // scrollY: '400px',
                // scrollCollapse: true,
                // paging: false,
                processing: true,
                serverSide: false,
                language: window.Misc.dataTableES(),
                searching: false,
                ajax: {
                    url: window.Misc.urlFull( Route.route('convocatoria.fase.voucher.getMentorignsPhase') ),
                    data: function( data ) {
                        data.codigo_registro_fase_usuario = _this.parameters.codigo_registro_fase_usuario
                    }
                },
                columns: [
                    { data: 'codigo_asesoria', name: 'codigo_asesoria' },
                    // { data: 'nombre_fase', name: 'nombre_fase' },
                    // { data: 'nombre_mentor', name: 'nombre_mentor' },
                    // { data: 'nombre_categoria_producto', name: 'nombre_categoria_producto' },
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
                        targets: 1,
                        orderable: true,
                        render: function ( data, type, full, row ) {
                            return window._tp.getStateName[full.codigo_estado];
                        }
                    },
                    {
                        targets: 2,
                        orderable: true,
                        render: function ( data, type, full, row ) {
                            return full.nombre_fase;
                        }
                    },
                    {
                        targets: 3,
                        orderable: true,
                        render: function ( data, type, full, row ) {
                            return full.nombre_mentor + ' <br>' + full.correo_mentor;
                        }
                    },
                    {
                        targets: 4,
                        orderable: true,
                        render: function ( data, type, full, row ) {
                            return full.codigo_mentoria;
                        }
                    },
                    {
                        targets: 5,
                        orderable: true,
                        render: function ( data, type, full, row ) {
                            if (full.estado_sesion != null) {
                                return window._tp.getStateName[full.estado_sesion];
                            }

                            return '';
                        }
                    },
                    {
                        targets: 6,
                        orderable: false,
                        className: 'text-center',
                        render: function ( data, type, full, row ) {
                            if (!_.isNull(full.codigo_mentoria) ){
                                return _this.templateButtonsSelectSession( {full: full, row: row} );
                            }
                            return '';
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

        /*onDeleteMentor: function (e) {
            e.preventDefault();
            e.stopPropagation();

            var _this = this,
                id = $(e.currentTarget).data('id');
            var data = {
                id: id,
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

                            var config = {
                                'text': text,
                                'type': type
                            };

                            _.extend( _this.configAlert, config );

                            window.Misc.showAlertBox( _this.configAlert );

                            _this.assignmentVoucherListTable.ajax.reload();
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
        }*/

        onSelectSession: function (e) {
            e.preventDefault();
            e.stopPropagation();

            //reset background color to all bottons
            $('.select_session').css('background-color', '');
            //set background color to botton
            e.target.style.backgroundColor = '#427B6F';

            console.log(e.target.value)

            this.$sessionmentoria = e.target.value;
            // $('#section_question_voucher').removeClass('hidden');
            $('#section_question_voucher').html(this.templateQuestionVoucher({ session: this.$sessionmentoria }));
        },

    });

})(jQuery, this, this.document);
