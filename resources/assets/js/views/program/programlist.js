/**
* Class ProgramListView of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramListView = Backbone.View.extend({

        el: '#programs-content',
        template: _.template( ($('#list-program-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize : function(opts){

            // extends parameters
            if( opts !== undefined && _.isObject(opts.parameters) )
                this.parameters = $.extend({},this.parameters, opts.parameters);

            //Init Attributes
            this.$spinnerPosts = $('<div>').attr('id','spinner-load-posts');

            // Events Listeners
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

            this.$el.html( this.template(attributes) );

            // initialize reference
            this.$wrapPagination = this.$('.wrap-pagination');
            this.$postsWrap = this.$('#browse-list-program');
            this.$noResults = this.$('.no-results-filter');

            // set paginations
            this.$wrapPagination.each(function(index, el) {
                var pagination = new app.Paginator({
                    className: 'right pagination inner-title-section',
                    collection: _this.collection,
                    attributes: {
                       // 
                    }
                });
                $(el).html( pagination.render().el );
            });
        },

        /**
        * get reset data
        * @param dataFilter Object
        * @param replace Boolean
        */
        getFirstData: function  (dataFilter, replace) {

            dataFilter || (dataFilter = {});
            replace || (replace = false);

            if(replace) {
                this.parameters.dataFilter = dataFilter;
            }else{
                _.extend( this.parameters.dataFilter, dataFilter );
            }

            this.collection.getFirstPage( {reset:true, data:_.clone(this.parameters.dataFilter)} ); 
            this.pageOld = this.collection.state.currentPage;
        },

        /**
        * Render view comment by model
        * @param Object programModel Model instance
        */
        addOne: function (programModel) {

           var view = new app.ProgramItemView({
                model: programModel,
                attributes: this.dataFilter
            });

            this.$postsWrap.find('tbody').append( view.render().el );
        },

        /**
        * Render all view Calls of the collection
        */
        addAll: function () {
            this.$postsWrap.find('tbody').html('');
            this.collection.forEach( this.addOne, this );
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function ( target, xhr, opts ) {

            if( Backbone.Collection.prototype.isPrototypeOf(target) ){
                this.$spinnerPosts.appendTo( this.$postsWrap.find('tbody') );
                window.Misc.setSpinner( this.$spinnerPosts );
            }
            // $('#loading-admin-app').modal('show');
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
                'wrap': this.$el,
                'direct': false,
                'callback': (function ($elSpinner) {
                    return function () {
                        $elSpinner.remove();
                    };
                })(this.$spinnerPosts)
            });

            window.Misc.removeSpinner({'wrap': this.$postsWrap})
            // $('#loading-admin-app').modal('hide');
        }
   });

})(jQuery, this, this.document);
