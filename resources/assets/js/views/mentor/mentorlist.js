/**
* Class MentorListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MentorListView = Backbone.View.extend({

        el: '#mentor-content',
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
            'click .success': 'onModalConfirm',
            'click .danger': 'onModalConfirm'
        },
        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            //
        },

        /*
         * Render View Element
         */
        render: function() {

            // Initialize attributes
            this.$mentorListSearchTable = this.$('#mentor-list-search-table');
            this.$searchMentorType  = this.$('#codigo_tipo_asesoria');
            this.$searchMentor  = this.$('#correo_electronico_mentor_filter_data');
            this.$filterMentor  = this.$('#nombre_mentor_filter_data');
            this.$searchEntrepreneur  = this.$('#correo_electronico_emprendedor_filter_data');
            this.$filterEntrepreneur  = this.$('#nombre_emprendedor_filter_data');
            this.$searchState   = this.$('#codigo_estado');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.mentorListSearchTable = this.$mentorListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('mentoria.index') ),
                    data: function( data ) {
                        data.codigo_tipo_asesoria = _this.$searchMentorType.val();
                        data.correo_electronico_mentor = _this.$searchMentor.val();
                        data.correo_electronico_emprendedor = _this.$searchEntrepreneur.val();
                        data.codigo_estado = _this.$searchState.val();
                    },
                },
                columns: [
                    { data: 'descripcion_asesoria', name: 'descripcion_asesoria'},
                    { data: 'nombre_mentor',        name: 'nombre_mentor' },
                    { data: 'nombre_emprendedor',   name: 'nombre_emprendedor' },
                    { data: 'nombre_emprendimiento',   name: 'nombre_emprendimiento' },
                    { data: 'fecha_asesoria',       name: 'fecha_asesoria' },
                    { data: 'hora_asesoria',       name: 'hora_asesoria', orderable: false },
                    { data: 'nombre_estado',        name: 'nombre_estado' },
                ],
                order: [
                    [ 4, 'desc' ]
                ],
                columnDefs: [
                    {
                        targets: 0,
                        render: function ( data, type, full, row ) {
                            var ucFirst = full.descripcion_asesoria.charAt(0).toUpperCase() + full.descripcion_asesoria.slice(1);
                            return '<a href="' + window.Misc.urlFull(Route.route('mentoria.show', {mentorium: full.codigo_asesoria}) ) + '" title="Ver mentoría" style="color:#3FC1A5">'+ucFirst+'</a>';
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    if( data.codigo_estado == window._tp.getState['active'] ){
                        if ( data.dias >= 3 && data.dias < 5 && data.contador_discusiones_asesoria == 0 ) {
                            $(row).css( {"color":"#E5A61E"} );
                        }

                        if( data.dias >= 6 && data.contador_discusiones_asesoria == 0 ){
                            $(row).css( {"color":"#C9302C"} );
                        }
                    }
                }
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
            this.mentorListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchMentorType.val('');
            this.$searchMentor.val('');
            this.$filterMentor.val('');
            this.$searchState.val('');
            this.$searchEntrepreneur.val('');
            this.$filterEntrepreneur.val('');

            this.mentorListSearchTable.ajax.reload();
        }
    });

})(jQuery, this, this.document);
