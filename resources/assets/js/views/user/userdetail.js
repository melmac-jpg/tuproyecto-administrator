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
            this.viewActivityLog = new app.ActivityLogView({
                parameters: {
                    'causer': this.parameters['userCode'],
                    'type': 'full'
                }
            });
            this.viewActivityLog.render();
        }
   });

})(jQuery, this, this.document);
