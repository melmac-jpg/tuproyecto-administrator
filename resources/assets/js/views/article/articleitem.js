/**
* Class ArticleItemView extend of Backbone View
* @author TuProyecto || Desarrollador : @krobing
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.ArticleItemView = Backbone.View.extend({

        tagName: 'tr',
        template: _.template( ($('#item-article-list-tpl').html() || '') ),
        events: {
        	// 
        },

        /**
        * Constructor Method
        */
        initialize: function(){

            //Init Attributes

            // Events Listener
            this.listenTo( this.model, "change", this.render );
        },

        /*
        * Render View Element
        */
        render: function(){
        	
            var attributes = this.model.toJSON();

            this.$el.html( this.template(attributes) );

            return this; 
        }
    });

})(jQuery, this, this.document);
