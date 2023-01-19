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
        //template: _.template( ($('#projects-list-tpl').html() || '') ),

        events: {

        },

        parameters: {
            dataFilter: {}
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {

        },

        /*
         * Render View Element
         */
        render: function() {
            // Initialize attributes
            this.$mentoriaMasivaShowTable = this.$('#mentoria-masiva-show-table');
            this.$mentoria_masiva = this.$('#mentoria_masiva').val();

            // this.$searchIdentificacion  = this.$('#numero_identificacion');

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
                    // {
                    //     targets: 1,
                    //     render: function ( data, type, full, row ) {
                    //         return '<a href="' + window.Misc.urlFull( Route.route('entidad.show', {entidad: full.nickname_usuario})) + '" title="Ver proyecto">'+full.nombre_usuario+'</a>';
                    //     }
                    // },
                    // {
                    //     targets: 5,
                    //     width: '10%',
                    //     orderable: false,
                    //     className: 'text-center',
                    //     render: function ( data, type, full, row ) {
                    //         var number_row = row.row;
                    //         // console.log('Full', number_row)
                    //         return _this.templateButtonsAction( {full: full, row: row} )
                    //     }
                    // }
                ]
            });

        },

    });

})(jQuery, this, this.document);
