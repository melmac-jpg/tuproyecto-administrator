/**
* Class AppRouter  of Backbone Router
* @author KOI || @dropecamargo
* @link http://koi-ti.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.AppRouter = new( Backbone.Router.extend({
        routes : { 
            'menu(/)': 'getMenuMain',
            'convocatoria/:convocatoria(?*queryString)': 'getProgram',
            'convocatoria(/)': 'getProgramMain'
        },

        /**
        * Constructor Method
        */
        initialize : function ( opts ){
            // Initialize resources
            
            /*Call Resources*/
            this.programList = new app.ProgramList();
        },
 
        /** 
        * Start Backbone history
        */
        start: function () {
            var config = { pushState: true };

            if( document.domain.search("localhost") != '-1')
                config.root = '/administrator/public/';

            Backbone.history.start( config );
        },

        /**
        * Parse queryString to object
        */
        parseQueryString : function(queryString) {
            var params = {};
            if(queryString) {
                _.each(
                    _.map(decodeURI(queryString).split(/&/g),function(el,i){
                        var aux = el.split('='), o = {};
                        if(aux.length >= 1){
                            var val = undefined;
                            if(aux.length == 2)
                                val = aux[1];
                            o[aux[0]] = val;
                        }
                        return o;
                    }),
                    function(o){
                        _.extend(params,o);
                    }
                );
            }
            return params;
        },  

        /**
        * get menu for institution
        */
        getMenuMain : function() {
            /*Menu Resources*/
            this.baseMenuView = new app.BaseMenuView();
            this.baseMenuView.render(); 
        },  

        /**
        * get program for institution
        */
        getProgramMain : function() {

            if ( this.programListView instanceof Backbone.View ){
                this.programListView.stopListening();
                this.programListView.undelegateEvents();
            }

            this.programListView = new app.ProgramListView( {collection:this.programList} );

            // Render list program
            this.programListView.render();
            this.programListView.trigger('getdata');
        },

        /**
        * show view in DetailProgram
        * @param String show
        */
        getProgram: function (program, queryString) {

            var queries = this.parseQueryString(queryString);
            queries.tab || (queries.tab = 'general');

            var parameters = {
                dataFilter: queries
            };

            this.programModel = new app.ProgramModel();
            this.programModel.idAttribute = 'codigo_convocatoria';
            this.programModel.set( {'codigo_convocatoria': program}, {'silent':true} );

            if ( this.programDetailView instanceof Backbone.View ){
                this.programDetailView.stopListening();
                this.programDetailView.undelegateEvents();
            }

            this.programDetailView = new app.ProgramDetailView({ model: this.programModel, parameters: parameters });
            this.programModel.fetch();
        }

    }) );

})(jQuery, this, this.document);

