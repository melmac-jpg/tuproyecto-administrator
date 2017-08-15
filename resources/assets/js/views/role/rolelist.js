/**
* Class RoleListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.RoleListView = Backbone.View.extend({

        el: '#role-content',
        template: _.template( ($('#role-list-tpl').html() || '') ),
        events: {
            'click .btn-search': 'search',
            'click .btn-clear': 'clear',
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

        },

        /*
         * Render View Element
         */
        render: function() {

            var attributes = {};
            this.$el.html( this.template(attributes) );

            // Initialize attributes
            this.$roleListSearchTable   = this.$('#role-list-search-table');
            this.$searchNombre          = this.$('#title');
            this.$searchDescription     = this.$('#descripcion');
            this.$formFilters           = this.$('#form-role-filter');

            // overwrite model id attribute
            this.referenceViews();
        },

        /**
         * reference to views
         */
        referenceViews: function () {

            var _this = this;
            this.roleListSearchTable = this.$roleListSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                "<'row'<'col-sm-12'tr>>" +
                "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('rol.index') ),
                    data: function( data ) {
                        data.title   = _this.$searchNombre.val();
                        data.description   = _this.$searchDescription.val();
                    },
                },
                columns: [
                    { data: 'title',        name: 'title'       },
                    { data: 'description',  name: 'description' },
                ],
                order: [
                    [ 1, 'asc' ]
                ],
                columnDefs: [
                    {
                        targets: 2,
                        width: '5%',
                        orderable: false,
                        render: function ( data, type, full, row ) {
                            // if( full.codigo_estado == window._tp.getState['active'] ) {
                            return '<a href="'+ window.Misc.urlFull(Route.route('rol.edit', {rol: full.id}) ) +'" title="Editar rol" class="btn btn-default btn-xs primary"><i class="glyphicon glyphicon-pencil blue"></i></a>'+
                                '<a href="'+ window.Misc.urlFull(Route.route('rol.edit', {rol: full.id}) ) +'" title="Editar rol" class="btn btn-default btn-xs success"><i class="glyphicon glyphicon-ok green"></i></a>';
                            // }
                        }
                    }
                ],
                fnRowCallback: function( row, data ) {
                }
            });
        },

        search: function(e) {
            e.preventDefault();
            this.roleListSearchTable.ajax.reload();
        },

        clear: function(e) {
            e.preventDefault();

            this.$searchNombre.val('');
            this.$searchDescription.val('');

            this.roleListSearchTable.ajax.reload();
        }
    });

})(jQuery, this, this.document);
