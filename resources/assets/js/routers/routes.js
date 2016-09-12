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
            'menu(/)': 'getMenuMain'
        }, 

        /**
        * Constructor Method
        */
        initialize : function ( opts ){
            // Initialize resources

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
        * get menu for institution
        */
        getMenuMain : function() {
            /*Menu Resources*/
            this.baseMenuView = new app.BaseMenuView();
            this.baseMenuView.render(); 
        }
    }) );

})(jQuery, this, this.document);

