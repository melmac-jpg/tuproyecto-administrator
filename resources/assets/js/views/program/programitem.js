/**
* Class ProgramItemView extend of Backbone View
* @author TuProyecto || Desarrollador : @xindykatalina
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ProgramItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#item-program-list-tpl').html() || '') ),
        events: {
        	// 
        },

        /**
        * Constructor Method
        */
        initialize: function(){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');
            
            //Init Attributes
            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });
            // Events Listener
            this.listenTo( this.model, "change", this.render );

            // Events Listener custome
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        /*
        * Render View Element
        */
        render: function(){
        	
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            return this; 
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

            this.ready();
        },

        /**
        * fires libraries js
        */
        ready: function () {
            var _this = this;

            // reload plugins
            if(typeof window.initComponent.select2Trigger == 'function' )
                window.initComponent.select2Trigger(); 

            if( typeof(window.initComponent.datepickerTrigger) == 'function')
                window.initComponent.datepickerTrigger();
        }
    });

})(jQuery, this, this.document);
