/**
* Class MarketplaceListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceListView = Backbone.View.extend({
        el: '#managements-content',
        template: _.template( ($('#management-list-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) ){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }
                
            //Init Attribute
            this.configAlert = {
                'wrapper': '#main-wrap',
                'closeTime': 6000,
                'speedOpen': 500,
                'speedClose': 500
            };

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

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
            this.$managementSearchTable = this.$('#management-search-table');

            // overwrite model id attribute
            this.referenceViews();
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
            //
        },

        /**
        * reference to views
        */
        referenceViews: function () {

            var _this = this;
            this.managementSearchTable = this.$managementSearchTable.DataTable({
                dom:"<'row'<'col-sm-5'i><'col-sm-7'p>>" +
                    "<'row'<'col-sm-12'tr>>" +
                    "<'row'<'col-sm-5'i><'col-sm-7'p>>",
                processing: true,
                serverSide: true,
                language: window.Misc.dataTableES(),
                ajax: {
                    url: window.Misc.urlFull( Route.route('reportes.gestion.index') ),
                    data: function( data ) {
                        //
                    }
                },
                columns: [
                    { data: 'name', name: 'name' },
                    { data: 'date', name: 'date' },
                    { data: 'size', name: 'size' }
                ],
                order: [
                    [ 0, 'desc' ]
                ],
                columnDefs: [
                    {
                        // targets: 0,
                        // render: function ( data, type, full, row ) {
                        //     if( full.codigo_estado == window._tp.getState['review'] ) {
                        //         return '<a href="' + window.Misc.urlFull( Route.route('marketplace.show', {marketplace: full.url_producto})) + '" title="Ver producto" style="color:#F88B26">'+full.nombre_producto+'</a>';
                        //     }else if(full.codigo_estado == window._tp.getState['inactive']){
                        //         return '<a href="' + window.Misc.urlFull( Route.route('marketplace.show', {marketplace: full.url_producto})) + '" title="Ver producto" style="color:#C9302C">'+full.nombre_producto+'</a>';
                        //     }else{
                        //         return '<a href="' + window.Misc.urlFull( Route.route('marketplace.show', {marketplace: full.url_producto})) + '" title="Ver producto">'+full.nombre_producto+'</a>';
                        //     }
                        // }
                    }
                ],
                fnRowCallback: function( row, data ) {
                    // 
                }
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
        }
   });

})(jQuery, this, this.document);
