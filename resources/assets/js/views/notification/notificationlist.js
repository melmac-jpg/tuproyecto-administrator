/**
* Class NotificationListView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.NotificationListView = Backbone.View.extend({
        el: '#output-content',
        events: {
            //
        },
        parameters: {
            //
        },

        /**
         * Constructor Method
         */
        initialize : function(opts) {
            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }
        },

        /*
         * Render View Element
         */
        render: function() {
console.log('entra');
            
        }

        
    });

})(jQuery, this, this.document);
