/**
* Class UserDetailView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.UserDetailView = Backbone.View.extend({

        el: '#user-content',
        templateMultiSelect: _.template( ($('#multiselect-tpl').html() || '') ),
        events: {
            //
        },
        parameters: {
            userCode: ''
        },

        /**
        * Constructor Method
        */
        initialize : function(opts) {

            if( _.isObject(opts) && opts.parameters ) {
                this.parameters = _.extend({}, this.parameters, opts.parameters);
            }

            // Events Listener
            this.listenTo( this.collection, 'reset', this.render );
        },

        /*
        * Render View Element
        */
        render: function() {
            var attributes = {};
            attributes.codigo_usuario = this.parameters['userCode'];
            attributes.roles = this.collection.toJSON();

            this.$('#multiple-select').html( this.templateMultiSelect( attributes ) );
            this.onShowActivitiesLog();

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if(typeof window.initComponent.multiselectTrigger == 'function' ){
                window.initComponent.multiselectTrigger();
            }
        },

        // show activities log
        onShowActivitiesLog: function () {
            // to render view user likes
            this.viewActivitiesLog = new window.app.ActivitiesLogListView({
                parameters: {
                    'causer': this.parameters['userCode']
                }
            });

            this.$('#activities-log').html( this.viewActivitiesLog.render().el );
            this.$('#activities-log').append( this.viewActivitiesLog.$wrapViewMore )
        }
   });

})(jQuery, this, this.document);
