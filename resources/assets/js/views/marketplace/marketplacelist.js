/**
* Class MarketplaceListView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.MarketplaceListView = Backbone.View.extend({

    	el: '#marketplaces-content',
        template: _.template( ($('#marketplace-list-tpl').html() || '') ),
        events: {
            'click .data-filter': 'onFilterProduct',
            'click .data-clean': 'onFilterClean',
            'click .data-export': 'onFilterExport'
        },
        parameters: {
            evaluation: '',
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // Extend options parameters
            if( _.isObject(opts.parameters) ){
                _.extend(this.parameters, opts.parameters);
            }

            //Init Attributes
           
            // Events Listener
            this.listenTo( this.collection, 'change', this.render );
            this.listenTo( this.collection, 'add', this.addOne );
            this.listenTo( this.collection, 'reset', this.addAll );
            this.listenTo( this.collection, 'request', this.loadSpinner);
            this.listenTo( this.collection, 'sync', this.responseServer);
            this.on('getdata', this.getFirstData);
        },

        /*
        * Render View Element
        */
        render: function(){

            var attributes = {},
                _this = this;

            attributes.dataFilter = this.parameters['dataFilter'];
            this.$el.html( this.template(attributes) );

            // initialize reference
            this.$noResults = this.$('.no-results-filter');

             //Init Attributes
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$formFilters = this.$('#form-product-filter');
            console.log(this.$formFilters);


             // set paginations
            this.$wrapPagination.each(function(index, el) {
                var pagination = new app.Paginator({
                    className: 'right pagination inner-title-section',
                    collection: _this.collection,
                    parameters: {
                        'nameForm': '#form-product-filter',
                        data: _this.parameters.dataFilter
                    }
                });
                $(el).html( pagination.render().el );
            });

            return this;
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getFirstData: function  (dataFilter, replace) {


            dataFilter || (dataFilter = {});
            replace || (replace = false);

            //dataFilter.evaluation = this.parameters['evaluation'];

            if(replace) {
                this.parameters.dataFilter = dataFilter;
            }else{
                _.extend( this.parameters.dataFilter, dataFilter );
            }
            this.collection.getFirstPage( {reset:true, data:_.clone(this.parameters.dataFilter)} );
            this.pageOld = this.collection.state.currentPage;
        },

        /**
        * on clean filter product
        */
        onFilterClean: function (e) {
            e.preventDefault();

            this.$formFilters[0].reset();
            this.$formFilters.find('[class*=choice-select]')
                      .select2("val", "");
            var dataFilter = {};
            this.getFirstData(dataFilter, replace = true);
        },

        /**
        * on filter product
        */
        onFilterProduct: function (e) {
            e.preventDefault();

            var dataFilter = window.Misc.formToJson(this.$formFilters);
            this.getFirstData(dataFilter);
        },

        /**
        * on filter export
        */
        onFilterExport: function (e) {

            e.preventDefault();
            data = window.Misc.formToJson(this.$formFilters);
            window.Misc.redirect( window.Misc.urlFull( Route.route( 'marketplace.exportar', data) ) );
        },

        /**
        * Render view comment by model
        * @param Object ProductModel Model instance
        */
        addOne: function (ProductModel) {

            var view = new app.MarketplacetItemView({
                model: ProductModel,
                parameters: {
                    dataFilter: this.parameters.dataFilter
                }
            });

            this.$el.find('tbody').append( view.render().el );
        },

        /**
        * Render all view products of the collection
        */
        addAll: function () {

            this.$el.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            window.Misc.setSpinner( this.$el.find('table') );
        },

        /**
        * response of the server
        */
        responseServer: function ( target, resp, opts ) {

            if( target instanceof Backbone.Collection && !target.length ){
                this.$noResults.fadeIn('fast');
            }else {
                this.$noResults.css('display', 'none');
            }

            window.Misc.removeSpinner({
                'wrap': this.$el.find('table'),
                'direct': false
            });
        }
   });

})(jQuery, this, this.document);





